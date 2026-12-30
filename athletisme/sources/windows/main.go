// Athlétisme HD, version Windows. Tout le jeu est dans l'exécutable : un petit serveur limité à ce PC
// le donne à une fenêtre Edge (ou Chrome) sans barre d'adresse, avec la carte graphique la plus puissante.
package main

import (
	"embed"
	"fmt"
	"io"
	"io/fs"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path"
	"path/filepath"
	"strings"
	"sync/atomic"
	"time"
)

//go:embed all:jeu
var fichiers embed.FS

// Port fixe : la progression est rangée par adresse, elle reste d'une partie à l'autre.
const portFixe = 47836
const signature = "athletisme-hd"

var signal atomic.Int64
var types = map[string]string{".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
	".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".wasm": "application/wasm"}

func navigateur() string {
	for _, r := range []string{`Microsoft\Edge\Application\msedge.exe`, `Google\Chrome\Application\chrome.exe`, `BraveSoftware\Brave-Browser\Application\brave.exe`} {
		for _, v := range []string{"ProgramFiles(x86)", "ProgramFiles", "ProgramW6432", "LOCALAPPDATA"} {
			if b := os.Getenv(v); b != "" {
				if p := filepath.Join(b, r); existe(p) {
					return p
				}
			}
		}
	}
	return ""
}
func existe(p string) bool { _, e := os.Stat(p); return e == nil }

func fenetre(url string) *exec.Cmd {
	nav := os.Getenv("ATHLE_NAVIGATEUR")
	if nav == "" {
		nav = navigateur()
	}
	if nav != "" {
		d := filepath.Join(os.Getenv("LOCALAPPDATA"), "AthletismeHD", "profil")
		os.MkdirAll(d, 0755)
		c := exec.Command(nav, "--app="+url, "--user-data-dir="+d, "--start-fullscreen", "--force_high_performance_gpu", "--ignore-gpu-blocklist",
			"--autoplay-policy=no-user-gesture-required", "--no-first-run", "--no-default-browser-check", "--hide-crash-restore-bubble",
			"--disable-background-mode", "--disable-features=Translate,msEdgeSidebarV2", "--disable-background-timer-throttling")
		if c.Start() == nil {
			return c
		}
	}
	exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
	return nil
}

func main() {
	url := fmt.Sprintf("http://127.0.0.1:%d/", portFixe)
	const fin = "?app=win"
	cl := http.Client{Timeout: 800 * time.Millisecond}
	if r, e := cl.Get(url + "ping"); e == nil {
		b, _ := io.ReadAll(io.LimitReader(r.Body, 64))
		r.Body.Close()
		if string(b) == signature {
			fenetre(url + fin)
			return
		}
	}
	ln, e := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", portFixe))
	if e != nil {
		if ln, e = net.Listen("tcp", "127.0.0.1:0"); e != nil {
			message("Le jeu n'a pas pu démarrer :\n" + e.Error())
			return
		}
		url = "http://" + ln.Addr().String() + "/"
	}
	jeu, _ := fs.Sub(fichiers, "jeu")
	quitter := make(chan bool, 1)
	hote := strings.TrimSuffix(strings.TrimPrefix(url, "http://"), "/")
	go http.Serve(ln, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// une page web ouverte ailleurs ne peut ni lire le jeu ni le fermer
		if r.Host != hote || (r.Header.Get("Sec-Fetch-Site") == "cross-site") {
			http.Error(w, "refusé", 403)
			return
		}
		w.Header().Set("Cache-Control", "no-cache")
		switch r.URL.Path {
		case "/ping":
			signal.Store(time.Now().Unix())
			io.WriteString(w, signature)
			return
		case "/quitter":
			w.WriteHeader(204)
			select {
			case quitter <- true:
			default:
			}
			return
		}
		n := strings.TrimPrefix(path.Clean(r.URL.Path), "/")
		if n == "" {
			n = "index.html"
		}
		b, e := fs.ReadFile(jeu, n)
		if e != nil {
			http.NotFound(w, r)
			return
		}
		if t := types[path.Ext(n)]; t != "" {
			w.Header().Set("Content-Type", t)
		}
		w.Write(b)
	}))
	signal.Store(0)
	c := fenetre(url + fin)
	debut := time.Now()
	for {
		select {
		case <-quitter:
			if c != nil {
				time.Sleep(300 * time.Millisecond)
				fermer(c.Process.Pid)
			}
			return
		case <-time.After(2 * time.Second):
		}
		d := signal.Load()
		if d == 0 && time.Since(debut) > 3*time.Minute || d != 0 && time.Now().Unix()-d > 90 {
			return
		}
	}
}
