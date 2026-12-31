// Application iPhone et iPad : affiche en plein écran le jeu contenu dans le dossier « jeu » de l'application.
// Version pour Pianola : lit aussi les pianos numériques (USB, Bluetooth) avec CoreMIDI et les donne à la page
// sous la forme de navigator.requestMIDIAccess, que Safari n'a pas.
import AVFoundation
import CoreMIDI
import UIKit
import WebKit

let SCHEMA = "jeu", ADRESSE = "jeu://app/index.html?app=ios"
func reglage(_ cle: String) -> String { Bundle.main.object(forInfoDictionaryKey: cle) as? String ?? "" }

/// Donne au jeu ses fichiers, lus dans l'application. Aucun réseau.
final class Fichiers: NSObject, WKURLSchemeHandler {
    private let types = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8", "json": "application/json; charset=utf-8", "webmanifest": "application/manifest+json", "png": "image/png", "jpg": "image/jpeg", "webp": "image/webp", "svg": "image/svg+xml", "woff2": "font/woff2", "mp3": "audio/mpeg", "wasm": "application/wasm"]
    func webView(_ vue: WKWebView, start tache: WKURLSchemeTask) {
        guard let url = tache.request.url else { return }
        var chemin = url.path
        if chemin.isEmpty || chemin.hasSuffix("/") { chemin += chemin.hasSuffix("/") ? "index.html" : "/index.html" }
        let racine = Bundle.main.bundleURL.appendingPathComponent("jeu").standardizedFileURL
        let fichier = racine.appendingPathComponent(chemin).standardizedFileURL
        var corps = Data(), code = 404
        if fichier.path.hasPrefix(racine.path + "/"), let d = try? Data(contentsOf: fichier, options: .mappedIfSafe) { corps = d; code = 200 }
        let entetes = ["Content-Type": types[fichier.pathExtension.lowercased()] ?? "application/octet-stream", "Content-Length": String(corps.count), "Cache-Control": "no-cache", "Access-Control-Allow-Origin": "*"]
        tache.didReceive(HTTPURLResponse(url: url, statusCode: code, httpVersion: "HTTP/1.1", headerFields: entetes)!)
        tache.didReceive(corps)
        tache.didFinish()
    }
    func webView(_ vue: WKWebView, stop tache: WKURLSchemeTask) {}
}

/// Écoute tous les pianos reliés à l'iPhone.
final class Pianos {
    private var client = MIDIClientRef(), port = MIDIPortRef(), pret = false
    var noms: ([String]) -> Void = { _ in }, message: ([UInt8]) -> Void = { _ in }
    func demarrer() {
        if !pret {
            pret = true
            MIDIClientCreateWithBlock("Pianola" as CFString, &client) { [weak self] n in
                if n.pointee.messageID == .msgSetupChanged { DispatchQueue.main.async { self?.brancher() } }
            }
            MIDIInputPortCreateWithProtocol(client, "Entree" as CFString, ._1_0, &port) { [weak self] liste, _ in
                var recus: [[UInt8]] = []
                for p in liste.unsafeSequence() {
                    let mots: [UInt32] = p.words().map { $0 }
                    var i = 0
                    while i < mots.count {
                        let m = mots[i], type = m >> 28
                        if type == 2 { recus.append([UInt8(m >> 16 & 255), UInt8(m >> 8 & 127), UInt8(m & 127)]) }
                        i += type < 3 ? 1 : type < 5 ? 2 : type == 5 ? 4 : 1
                    }
                }
                if !recus.isEmpty { DispatchQueue.main.async { recus.forEach { self?.message($0) } } }
            }
        }
        brancher()
    }
    private func brancher() {
        var liste: [String] = []
        for i in 0..<MIDIGetNumberOfSources() {
            let s = MIDIGetSource(i); var coupe: Int32 = 0, nom: Unmanaged<CFString>?
            MIDIObjectGetIntegerProperty(s, kMIDIPropertyOffline, &coupe)
            MIDIObjectGetStringProperty(s, kMIDIPropertyDisplayName, &nom)
            let n = nom?.takeRetainedValue() as String? ?? "Piano"
            if coupe != 0 || n.hasPrefix("Session") || n.hasPrefix("Network") { continue }
            MIDIPortConnectSource(port, s, nil); liste.append(n)
        }
        noms(liste)
    }
}

final class Ecran: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var vue: WKWebView!
    private let pianos = Pianos()
    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .all }

    override func viewDidLoad() {
        super.viewDidLoad()
        let n = UInt32(reglage("JeuCouleur"), radix: 16) ?? 0
        let fond = UIColor(red: CGFloat(n >> 16 & 255) / 255, green: CGFloat(n >> 8 & 255) / 255, blue: CGFloat(n & 255) / 255, alpha: 1)
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(Fichiers(), forURLScheme: SCHEMA)
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.add(self, name: "partager")
        c.userContentController.add(self, name: "midi")
        // Partage par la fenêtre d'iOS : dans une application, la page n'a pas accès à celui de Safari.
        let pont = """
        (()=>{const S='\(reglage("JeuSite"))',L=t=>String(t||'').replace(/jeu:\\/\\/app\\/(index\\.html)?/g,S),
        P=async d=>{const t=L(d.text),u=L(d.url);webkit.messageHandlers.partager.postMessage(u&&!t.includes(u)?(t?t+' ':'')+u:t)};
        Object.defineProperty(navigator,'share',{value:P,configurable:true});
        window.Appli={partager:t=>P({text:t}),quitter:()=>location.replace('\(ADRESSE)')};
        const A={inputs:new Map(),outputs:new Map(),sysexEnabled:false,onstatechange:null};let pret,p0=new Promise(r=>pret=r);
        navigator.requestMIDIAccess=()=>{webkit.messageHandlers.midi.postMessage('demarrer');return p0.then(()=>A)};
        window.__pianoNoms=N=>{const V=A.inputs;A.inputs=new Map(N.map((n,i)=>[n+i,V.get(n+i)||{id:n+i,name:n,state:'connected',type:'input',onmidimessage:null}]));pret();A.onstatechange&&A.onstatechange({})};
        window.__pianoNote=d=>{const v=A.inputs.values().next().value;v&&v.onmidimessage&&v.onmidimessage({data:new Uint8Array(d)})};
        window.PIANOLA_APPLI=true})()
        """
        c.userContentController.addUserScript(WKUserScript(source: pont, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        vue = WKWebView(frame: view.bounds, configuration: c)
        vue.translatesAutoresizingMaskIntoConstraints = false
        vue.isOpaque = false
        vue.backgroundColor = fond; view.backgroundColor = fond
        vue.scrollView.contentInsetAdjustmentBehavior = .never
        vue.scrollView.bounces = false
        vue.allowsLinkPreview = false
        vue.navigationDelegate = self; vue.uiDelegate = self
        view.addSubview(vue)
        let g = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([vue.topAnchor.constraint(equalTo: g.topAnchor), vue.leadingAnchor.constraint(equalTo: g.leadingAnchor), vue.trailingAnchor.constraint(equalTo: g.trailingAnchor), vue.bottomAnchor.constraint(equalTo: view.bottomAnchor)])
        pianos.noms = { [weak self] n in
            guard let j = try? JSONSerialization.data(withJSONObject: n), let t = String(data: j, encoding: .utf8) else { return }
            self?.vue.evaluateJavaScript("window.__pianoNoms&&__pianoNoms(\(t))")
        }
        pianos.message = { [weak self] o in self?.vue.evaluateJavaScript("window.__pianoNote&&__pianoNote(\(o))") }
        vue.load(URLRequest(url: URL(string: ADRESSE)!))
        #if ESSAI
        essai()
        #endif
    }

    #if ESSAI
    // Essai dans le simulateur : un faux piano envoie les notes attendues, on note ce que la page reçoit.
    private func essai() {
        var c = MIDIClientRef(), s = MIDIEndpointRef()
        MIDIClientCreateWithBlock("Essai" as CFString, &c, nil)
        let e = MIDISourceCreateWithProtocol(c, "P-S500 essai" as CFString, ._1_0, &s)
        var journal = ["source \(e)"]
        func jouer(_ n: Int) { for v in [90, 0] {
            var l = MIDIEventList(), m = UInt32(0x2090_0000) | UInt32(n) << 8 | UInt32(v)
            let p = MIDIEventListInit(&l, ._1_0); _ = MIDIEventListAdd(&l, MemoryLayout<MIDIEventList>.size, p, 0, 1, &m)
            MIDIReceivedEventList(s, &l) } }
        func js(_ t: String, _ f: @escaping (Any?) -> Void = { _ in }) { vue.evaluateJavaScript(t) { r, x in f(r ?? x) } }
        let etat = "JSON.stringify([__pianola.s.mode,__pianola.s.gi,__pianola.s.wait,__pianola.s.score,__pianola.piano.nomsI,__pianola.piano.recus,__pianola.s.pos,__pianola.s.ac,__pianola.s.etat,Math.round(performance.now()),document.getElementById('cps').textContent])"
        func note(_ t: String) { js(etat) { journal.append(t + " " + String(describing: $0 ?? "")); try? journal.joined(separator: "\n").write(toFile: NSHomeDirectory() + "/Documents/essai.txt", atomically: true, encoding: .utf8) } }
        func apres(_ d: Double, _ f: @escaping () -> Void) { DispatchQueue.main.asyncAfter(deadline: .now() + d, execute: f) }
        apres(25) { js("__pianola.ouvrir('france-au-clair-de-la-lune')") }
        apres(35) { jouer(60) }
        apres(37) { note("choix") }
        apres(40) { js("__pianola.lancer('P')") }
        apres(55) { note("attente") }
        for k in 0..<6 { apres(60 + Double(k) * 3) { js("JSON.stringify([...__pianola.s.gates[__pianola.s.gi].need.keys()])") { r in
            if let t = r as? String, let d = t.data(using: .utf8), let l = try? JSONSerialization.jsonObject(with: d) as? [Int] { l.forEach(jouer); note("accord \(k) \(l)") } } } }
        apres(80) { note("apres 6") }
    }
    #endif

    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        if m.name == "midi" { return pianos.demarrer() }
        guard let t = m.body as? String, presentedViewController == nil else { return }
        let f = UIActivityViewController(activityItems: [t], applicationActivities: nil)
        f.popoverPresentationController?.sourceView = view
        f.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        present(f, animated: true)
    }
    // Les liens vers d'autres sites s'ouvrent dans Safari.
    func webView(_ v: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = a.request.url, a.targetFrame?.isMainFrame != false, ["http", "https"].contains(u.scheme ?? "") else { return decisionHandler(.allow) }
        decisionHandler(.cancel); UIApplication.shared.open(u)
    }
    func webView(_ v: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let u = a.request.url { if u.scheme == SCHEMA { v.load(a.request) } else { UIApplication.shared.open(u) } }
        return nil
    }
    // iOS peut fermer la page quand la mémoire manque : on relance le jeu au lieu de laisser un écran vide.
    func webViewWebContentProcessDidTerminate(_ v: WKWebView) { v.load(URLRequest(url: URL(string: ADRESSE)!)) }

    func webView(_ v: WKWebView, runJavaScriptAlertPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() }); present(a, animated: true)
    }
    func webView(_ v: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Annuler", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) }); present(a, animated: true)
    }
    func webView(_ v: WKWebView, runJavaScriptTextInputPanelWithPrompt m: String, defaultText d: String?, initiatedByFrame f: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addTextField { $0.text = d }
        a.addAction(UIAlertAction(title: "Annuler", style: .cancel) { _ in completionHandler(nil) })
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(a.textFields?.first?.text) }); present(a, animated: true)
    }
}

final class Scene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    func scene(_ s: UIScene, willConnectTo: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let s = s as? UIWindowScene else { return }
        window = UIWindow(windowScene: s); window?.rootViewController = Ecran(); window?.makeKeyAndVisible()
    }
    func sceneDidBecomeActive(_ s: UIScene) {
        UIApplication.shared.isIdleTimerDisabled = true
        try? AVAudioSession.sharedInstance().setCategory(.playback, options: .mixWithOthers)
        try? AVAudioSession.sharedInstance().setActive(true)
    }
}

@main final class Application: UIResponder, UIApplicationDelegate {
    func application(_ a: UIApplication, configurationForConnecting s: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let c = UISceneConfiguration(name: nil, sessionRole: s.role); c.delegateClass = Scene.self; return c
    }
}
