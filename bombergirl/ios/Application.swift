// Application iPhone et iPad : affiche en plein écran le jeu contenu dans le dossier « jeu » de l'application.
// Le même programme sert à tous les jeux : le nom, la couleur et l'adresse du site viennent d'Info.plist.
import AVFoundation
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

final class Ecran: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var vue: WKWebView!
    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .landscape }

    override func viewDidLoad() {
        super.viewDidLoad()
        let n = UInt32(reglage("JeuCouleur"), radix: 16) ?? 0
        let fond = UIColor(red: CGFloat(n >> 16 & 255) / 255, green: CGFloat(n >> 8 & 255) / 255, blue: CGFloat(n & 255) / 255, alpha: 1)
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(Fichiers(), forURLScheme: SCHEMA)
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.add(self, name: "partager")
        // Partage par la fenêtre d'iOS : dans une application, la page n'a pas accès à celui de Safari.
        let pont = """
        (()=>{const S='\(reglage("JeuSite"))',L=t=>String(t||'').replace(/jeu:\\/\\/app\\/(index\\.html)?/g,S),
        P=async d=>{const t=L(d.text),u=L(d.url);webkit.messageHandlers.partager.postMessage(u&&!t.includes(u)?(t?t+' ':'')+u:t)};
        Object.defineProperty(navigator,'share',{value:P,configurable:true});
        window.Appli={partager:t=>P({text:t}),quitter:()=>location.replace('\(ADRESSE)')}})()
        """
        c.userContentController.addUserScript(WKUserScript(source: pont, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        vue = WKWebView(frame: view.bounds, configuration: c)
        vue.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        vue.isOpaque = false
        vue.backgroundColor = fond; view.backgroundColor = fond
        vue.scrollView.contentInsetAdjustmentBehavior = .never
        vue.scrollView.isScrollEnabled = false
        vue.scrollView.bounces = false
        vue.allowsLinkPreview = false
        vue.navigationDelegate = self; vue.uiDelegate = self
        view.addSubview(vue)
        vue.load(URLRequest(url: URL(string: ADRESSE)!))
        #if ESSAI
        for s in [25.0, 50.0] { DispatchQueue.main.asyncAfter(deadline: .now() + s) { [self] in
            vue.callAsyncJavaScript(ESSAI_JS, arguments: ["s": s], in: nil, in: .page) { r in
                try? "\(r)".write(toFile: NSHomeDirectory() + "/Documents/essai-\(Int(s)).txt", atomically: true, encoding: .utf8)
            } } }
        #endif
    }

    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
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
