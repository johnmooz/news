package fr.jonathan.pianola;
import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.content.*;
import android.net.Uri;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import java.io.*;
import java.util.*;

/** Pianola sur téléphone et tablette Android : tout est dans l'application, qui lit aussi le piano relié en USB. */
public class Principal extends Activity {
    private static final String HOTE = "appassets.androidplatform.net", ADR = "https://" + HOTE + "/index.html?app=android";
    private WebView vue; private Piano piano; private ValueCallback<Uri[]> choix; private PermissionRequest micro;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().setStatusBarColor(0xff25050e); getWindow().setNavigationBarColor(0xff25050e);
        vue = new WebView(this);
        vue.setBackgroundColor(0xff25050e);
        WebSettings s = vue.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false); s.setAllowContentAccess(true); s.setTextZoom(100);
        vue.addJavascriptInterface(new Pont(), "PianoNatif");
        piano = new Piano(this, new Piano.Ecoute() {
            public void noms(List<String> n) { js("window.__pianoNoms&&__pianoNoms(" + Piano.js(n) + ")"); }
            public void note(byte[] d, int o, int n) { js("window.__pianoNote&&__pianoNote(" + Piano.js(d, o, n) + ")"); }
        });
        vue.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> f, FileChooserParams p) {
                if (choix != null) choix.onReceiveValue(null);
                choix = f;
                try { startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true), 1); }
                catch (ActivityNotFoundException e) { choix = null; return false; }
                return true;
            }
            @Override public void onPermissionRequest(final PermissionRequest r) { runOnUiThread(new Runnable() { public void run() {
                if (!Arrays.asList(r.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) { r.deny(); return; }
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                else { micro = r; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 2); }
            } }); }
        });
        vue.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return HOTE.equals(r.getUrl().getHost()) ? fichier(r.getUrl().getPath()) : null;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, String u) {
                if (HOTE.equals(Uri.parse(u).getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u))); } catch (ActivityNotFoundException e) { }
                return true;
            }
        });
        setContentView(vue);
        vue.loadUrl(ADR);
    }
    private WebResourceResponse fichier(String c) {
        String n = c == null || c.length() < 2 ? "index.html" : c.substring(1), x = n.substring(n.lastIndexOf('.') + 1), t = "application/octet-stream";
        switch (x) {
            case "html": case "css": t = "text/" + x; break;
            case "js": t = "text/javascript"; break;
            case "png": case "webp": t = "image/" + x; break;
            case "woff2": t = "font/woff2"; break;
            case "json": case "webmanifest": t = "application/json"; break;
        }
        String jeu = t.startsWith("text") || t.endsWith("json") ? "utf-8" : null;
        Map<String, String> h = new HashMap<String, String>();
        h.put("Cache-Control", "no-cache");
        try { return new WebResourceResponse(t, jeu, 200, "OK", h, getAssets().open("jeu/" + n)); }
        catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Absent", h, new ByteArrayInputStream(new byte[0])); }
    }
    private void js(final String t) { runOnUiThread(new Runnable() { public void run() { if (vue != null) vue.evaluateJavascript(t, null); } }); }
    @Override protected void onActivityResult(int q, int r, Intent d) {
        if (q != 1 || choix == null) return;
        Uri[] u = null;
        if (r == RESULT_OK && d != null) {
            if (d.getClipData() != null) { u = new Uri[d.getClipData().getItemCount()]; for (int i = 0; i < u.length; i++) u[i] = d.getClipData().getItemAt(i).getUri(); }
            else if (d.getData() != null) u = new Uri[]{d.getData()};
        }
        choix.onReceiveValue(u); choix = null;
    }
    @Override public void onRequestPermissionsResult(int q, String[] p, int[] g) {
        if (q != 2 || micro == null) return;
        if (g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED) micro.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); else micro.deny();
        micro = null;
    }
    @Override protected void onPause() { super.onPause(); vue.onPause(); }
    @Override protected void onResume() { super.onResume(); vue.onResume(); }
    @Override protected void onDestroy() { piano.arreter(); WebView v = vue; vue = null; v.destroy(); super.onDestroy(); }
    /** Retour : ferme les réglages ou le lecteur ; depuis le répertoire, quitte l'application. */
    @Override public void onBackPressed() {
        vue.evaluateJavascript("(()=>{const o=i=>!document.getElementById(i).hidden;if(!o('sheet')&&!o('player'))return 0;document.getElementById(o('sheet')?'sx':'close').click();return 1})()", new ValueCallback<String>() {
            public void onReceiveValue(String r) { if ("0".equals(r)) finish(); }
        });
    }
    private class Pont { @JavascriptInterface public void demarrer() { piano.demarrer(); }
        @JavascriptInterface public boolean sortie() { return piano.sortie(); }
        @JavascriptInterface public void envoyer(int a, int b, int v) { piano.envoyer(a, b, v); }
        @JavascriptInterface public void octets(String t) { String[] x = t.split(" "); byte[] d = new byte[x.length]; for (int i = 0; i < d.length; i++) d[i] = (byte) Integer.parseInt(x[i]); piano.longMessage(d); } }
}
