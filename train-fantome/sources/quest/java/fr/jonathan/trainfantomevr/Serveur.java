package fr.jonathan.trainfantomevr;
import android.app.*;import android.content.*;import android.content.res.AssetFileDescriptor;import android.os.*;
import java.io.*;import java.net.*;import java.util.concurrent.*;
/** Sert les fichiers du jeu, contenus dans l'application, au navigateur du casque. Rien n'est accessible depuis le réseau : l'écoute se limite à l'appareil. */
public class Serveur extends Service{
 public static final int PORT=8641;static volatile boolean pret=false;private ServerSocket prise;private final ExecutorService fils=Executors.newCachedThreadPool();
 @Override public IBinder onBind(Intent i){return null;}
 @Override public int onStartCommand(Intent i,int f,int n){
  if(i!=null&&"stop".equals(i.getAction())){stopForeground(true);stopSelf();return START_NOT_STICKY;}
  PendingIntent ouvrir=PendingIntent.getActivity(this,0,new Intent(this,Principal.class),0x04000000);
  startForeground(1,new Notification.Builder(this).setSmallIcon(android.R.drawable.ic_media_play).setContentTitle("Train fantôme").setContentText("Le jeu est ouvert").setContentIntent(ouvrir).build());
  if(prise==null)demarrer();return START_STICKY;}
 private void demarrer(){fils.execute(new Runnable(){public void run(){try{prise=new ServerSocket();prise.setReuseAddress(true);prise.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"),PORT),32);pret=true;while(!prise.isClosed()){final Socket s=prise.accept();fils.execute(new Runnable(){public void run(){repondre(s);}});}}catch(IOException e){pret=false;}}});}
 private static String type(String c){if(c.endsWith(".html"))return"text/html; charset=utf-8";if(c.endsWith(".js"))return"text/javascript; charset=utf-8";if(c.endsWith(".webp"))return"image/webp";if(c.endsWith(".png"))return"image/png";if(c.endsWith(".css"))return"text/css; charset=utf-8";if(c.endsWith(".woff2"))return"font/woff2";if(c.endsWith(".webmanifest"))return"application/manifest+json";return"application/octet-stream";}
 private void repondre(Socket s){try{s.setSoTimeout(15000);BufferedReader r=new BufferedReader(new InputStreamReader(s.getInputStream(),"ISO-8859-1"));String l=r.readLine();if(l==null){s.close();return;}String h;while((h=r.readLine())!=null&&h.length()>0);
   String[]p=l.split(" ");String c=p.length>1?p[1]:"/";int q=c.indexOf('?');if(q>=0)c=c.substring(0,q);c=URLDecoder.decode(c,"UTF-8");if(c.equals("/"))c="/index.html";OutputStream o=new BufferedOutputStream(s.getOutputStream(),65536);
   AssetFileDescriptor d=null;if(!c.contains(".."))try{d=getAssets().openFd("jeu"+c);}catch(IOException e){}
   if(d==null){o.write("HTTP/1.1 404 Absent\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".getBytes("ISO-8859-1"));}
   else{o.write(("HTTP/1.1 200 OK\r\nContent-Type: "+type(c)+"\r\nContent-Length: "+d.getLength()+"\r\nCache-Control: no-cache\r\nConnection: close\r\n\r\n").getBytes("ISO-8859-1"));if(!"HEAD".equals(p[0])){InputStream e=d.createInputStream();byte[]b=new byte[65536];int n;while((n=e.read(b))>0)o.write(b,0,n);e.close();}d.close();}
   o.flush();s.close();}catch(IOException e){try{s.close();}catch(IOException x){}}}
 @Override public void onDestroy(){pret=false;try{if(prise!=null)prise.close();}catch(IOException e){}prise=null;fils.shutdownNow();super.onDestroy();}
}
