package fr.jonathan.pianolara;
import android.app.*;import android.content.*;import android.content.res.AssetFileDescriptor;import android.os.*;
import java.io.*;import java.net.*;import java.util.*;import java.util.concurrent.*;
/** Sert les fichiers de Pianola au navigateur du casque, et lui envoie sur /piano les notes du piano relié en USB. Rien n'est accessible depuis le réseau : l'écoute se limite à l'appareil. */
public class Serveur extends Service{
 public static final int PORT=8656;static volatile boolean pret=false;private ServerSocket prise;private Piano piano;private volatile String noms="{\"noms\":[]}";private final Set<BlockingQueue<String>> files=new CopyOnWriteArraySet<BlockingQueue<String>>();private final ExecutorService fils=Executors.newCachedThreadPool();
 @Override public IBinder onBind(Intent i){return null;}
 @Override public int onStartCommand(Intent i,int f,int n){
  if(i!=null&&"stop".equals(i.getAction())){stopForeground(true);stopSelf();return START_NOT_STICKY;}
  PendingIntent ouvrir=PendingIntent.getActivity(this,0,new Intent(this,Principal.class),0x04000000);
  startForeground(1,new Notification.Builder(this).setSmallIcon(android.R.drawable.ic_media_play).setContentTitle("Pianola").setContentText("Pianola est ouvert").setContentIntent(ouvrir).build());
  if(prise==null)demarrer();return START_STICKY;}
 private void demarrer(){fils.execute(new Runnable(){public void run(){try{prise=new ServerSocket();prise.setReuseAddress(true);prise.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"),PORT),32);pret=true;while(!prise.isClosed()){final Socket s=prise.accept();fils.execute(new Runnable(){public void run(){repondre(s);}});}}catch(IOException e){pret=false;}}});}
 private void envoyer(String t){for(BlockingQueue<String> q:files)q.offer(t);}
 /** Flux continu (Server-Sent Events) : noms des pianos, puis chaque note. */
 private void flux(OutputStream o,Socket s)throws IOException{s.setSoTimeout(0);BlockingQueue<String> q=new LinkedBlockingQueue<String>();files.add(q);
  try{o.write("HTTP/1.1 200 OK\r\nContent-Type: text/event-stream\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n".getBytes("ISO-8859-1"));q.offer(noms);
   new Handler(Looper.getMainLooper()).post(new Runnable(){public void run(){if(piano==null)piano=new Piano(Serveur.this,new Piano.Ecoute(){public void noms(List<String> n){noms="{\"noms\":"+Piano.js(n)+"}";envoyer(noms);}public void note(byte[] d,int a,int n){envoyer("{\"n\":"+Piano.js(d,a,n)+"}");}});piano.demarrer();}});
   while(true){String t=q.poll(15,TimeUnit.SECONDS);o.write((t==null?": \n\n":"data: "+t+"\n\n").getBytes("UTF-8"));o.flush();}}catch(InterruptedException x){}finally{files.remove(q);}}
 private static String type(String c){if(c.endsWith(".html"))return"text/html; charset=utf-8";if(c.endsWith(".js"))return"text/javascript; charset=utf-8";if(c.endsWith(".webp"))return"image/webp";if(c.endsWith(".png"))return"image/png";if(c.endsWith(".css"))return"text/css; charset=utf-8";if(c.endsWith(".woff2"))return"font/woff2";if(c.endsWith(".webmanifest"))return"application/manifest+json";return"application/octet-stream";}
 private void repondre(Socket s){try{s.setSoTimeout(15000);BufferedReader r=new BufferedReader(new InputStreamReader(s.getInputStream(),"ISO-8859-1"));String l=r.readLine();if(l==null){s.close();return;}String h;while((h=r.readLine())!=null&&h.length()>0);
   String[]p=l.split(" ");String c=p.length>1?p[1]:"/";int q=c.indexOf('?');if(q>=0)c=c.substring(0,q);c=URLDecoder.decode(c,"UTF-8");if(c.equals("/"))c="/index.html";OutputStream o=new BufferedOutputStream(s.getOutputStream(),65536);if(c.equals("/piano")){flux(o,s);s.close();return;}
   AssetFileDescriptor d=null;if(!c.contains(".."))try{d=getAssets().openFd("jeu"+c);}catch(IOException e){}
   if(d==null){o.write("HTTP/1.1 404 Absent\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".getBytes("ISO-8859-1"));}
   else{o.write(("HTTP/1.1 200 OK\r\nContent-Type: "+type(c)+"\r\nContent-Length: "+d.getLength()+"\r\nCache-Control: no-cache\r\nConnection: close\r\n\r\n").getBytes("ISO-8859-1"));if(!"HEAD".equals(p[0])){InputStream e=d.createInputStream();byte[]b=new byte[65536];int n;while((n=e.read(b))>0)o.write(b,0,n);e.close();}d.close();}
   o.flush();s.close();}catch(IOException e){try{s.close();}catch(IOException x){}}}
 @Override public void onDestroy(){pret=false;if(piano!=null)piano.arreter();try{if(prise!=null)prise.close();}catch(IOException e){}prise=null;fils.shutdownNow();super.onDestroy();}
}
