// SombrEvil - version Windows
// Tout le jeu est intégré dans l'exécutable. Au lancement, un petit serveur local
// (127.0.0.1) le sert, puis une fenêtre d'application Edge (ou Chrome) s'ouvre sans
// barre d'adresse. Le programme s'arrête tout seul quand la fenêtre est fermée.
package main

import (
	"bytes"
	"embed"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path"
	"path/filepath"
	"strings"
	"sync/atomic"
	"syscall"
	"time"
	"unsafe"
)

//go:embed all:jeu
var fichiers embed.FS

const portFixe = 47867 // port fixe : les réglages restent d'une partie à l'autre
const signature = "jojo-sombrevil"

var dernierSignal atomic.Int64

// Types fixés ici : le registre Windows peut annoncer un mauvais type pour .js
var types = map[string]string{".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".woff2": "font/woff2", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".mp3": "audio/mpeg", ".json": "application/json", ".bin": "application/octet-stream", ".webmanifest": "application/manifest+json"}

func message(texte string) {
	p := syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW")
	t, _ := syscall.UTF16PtrFromString(texte)
	c, _ := syscall.UTF16PtrFromString("SombrEvil")
	p.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), 0x10)
}

func navigateur() string {
	for _, r := range []string{`Microsoft\Edge\Application\msedge.exe`, `Google\Chrome\Application\chrome.exe`, `BraveSoftware\Brave-Browser\Application\brave.exe`} {
		for _, v := range []string{"ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA"} {
			if b := os.Getenv(v); b != "" {
				p := filepath.Join(b, r)
				if _, err := os.Stat(p); err == nil {
					return p
				}
			}
		}
	}
	return ""
}

func ouvrir(url string) {
	dossier := filepath.Join(os.Getenv("LOCALAPPDATA"), "SombrEvil")
	os.MkdirAll(dossier, 0755)
	if nav := navigateur(); nav != "" {
		cmd := exec.Command(nav, "--app="+url, "--user-data-dir="+filepath.Join(dossier, "profil"), "--start-maximized", "--window-size=1440,900",
			"--autoplay-policy=no-user-gesture-required", "--no-first-run", "--no-default-browser-check", "--disable-features=Translate",
			"--force_high_performance_gpu", "--ignore-gpu-blocklist", "--disable-pinch", "--disable-background-timer-throttling", "--disable-renderer-backgrounding")
		if cmd.Start() == nil {
			return
		}
	}
	exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
}

func servir(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path == "/ping" {
		dernierSignal.Store(time.Now().Unix())
		w.Header().Set("Cache-Control", "no-store")
		io.WriteString(w, signature)
		return
	}
	if r.URL.Path == "/fermer" { // bouton Quitter : arrêt dans quelques secondes si plus aucune fenêtre ne donne signe de vie
		dernierSignal.Store(time.Now().Unix() - 144)
		w.WriteHeader(http.StatusNoContent)
		return
	}
	nom := path.Clean("/" + r.URL.Path)
	if nom == "/" {
		nom = "/index.html"
	}
	b, err := fichiers.ReadFile("jeu" + nom)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	if nom == "/index.html" { // battement de coeur : la fenêtre fermée, le programme s'arrête
		b = bytes.Replace(b, []byte("</body>"), []byte(`<script>(function(){function p(){fetch('/ping',{cache:'no-store'}).catch(function(){})}p();setInterval(p,4000);window.__appWindows=true})()</script></body>`), 1)
	}
	if t := types[strings.ToLower(path.Ext(nom))]; t != "" {
		w.Header().Set("Content-Type", t)
	}
	w.Header().Set("Cache-Control", "no-store")
	w.Write(b)
}

func main() {
	url := fmt.Sprintf("http://127.0.0.1:%d/", portFixe)
	cl := http.Client{Timeout: 800 * time.Millisecond}
	if r, err := cl.Get(url + "ping"); err == nil { // déjà lancé : nouvelle fenêtre
		b, _ := io.ReadAll(r.Body)
		r.Body.Close()
		if string(b) == signature {
			ouvrir(url)
			return
		}
	}
	ln, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", portFixe))
	if err != nil {
		if ln, err = net.Listen("tcp", "127.0.0.1:0"); err != nil {
			message("Impossible de démarrer le jeu :\n" + err.Error())
			return
		}
		url = "http://" + ln.Addr().String() + "/"
	}
	go http.Serve(ln, http.HandlerFunc(servir))
	debut := time.Now()
	ouvrir(url)
	for {
		time.Sleep(3 * time.Second)
		if d := dernierSignal.Load(); d == 0 {
			if time.Since(debut) > 3*time.Minute {
				return
			}
		} else if time.Now().Unix()-d > 150 {
			return
		}
	}
}
