package fr.jonathan.athletisme;
import android.app.Activity;
import android.content.*;
import android.net.Uri;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import java.io.*;
import java.util.*;

/** Athlétisme HD sur téléphone et tablette Android : tout le jeu est dans l'application, affiché en plein écran. */
public class Principal extends Activity {
    private static final String HOTE = "appassets.androidplatform.net", ADR = "https://" + HOTE + "/index.html?app=android";
    private WebView vue;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        try { // image jusque sous l'encoche (Android 9 et plus)
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.getClass().getField("layoutInDisplayCutoutMode").setInt(p, 1); getWindow().setAttributes(p);
        } catch (Exception e) { }
        vue = new WebView(this);
        vue.setBackgroundColor(0xff1b3fd6);
        WebSettings s = vue.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100);
        vue.addJavascriptInterface(new Pont(), "Appli");
        vue.setWebChromeClient(new WebChromeClient());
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
        plein();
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
    private void plein() {
        vue.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) plein(); }
    @Override protected void onPause() { super.onPause(); vue.onPause(); }
    @Override protected void onResume() { super.onResume(); vue.onResume(); }
    @Override protected void onDestroy() { vue.destroy(); super.onDestroy(); }
    /** Le bouton retour du téléphone agit comme Échap : pause en course, page précédente dans les menus. */
    @Override public void onBackPressed() {
        vue.evaluateJavascript("for(const t of['keydown','keyup'])document.body.dispatchEvent(new KeyboardEvent(t,{code:'Escape',key:'Escape',bubbles:true}))", null);
    }
    private class Pont {
        @JavascriptInterface public void quitter() { runOnUiThread(new Runnable() { public void run() { finish(); } }); }
        @JavascriptInterface public void partager(final String t) { runOnUiThread(new Runnable() { public void run() {
            startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), "Partager le code"));
        } }); }
    }
}
