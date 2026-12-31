package PAQUET;
import android.app.PendingIntent;import android.content.*;import android.hardware.usb.*;import android.media.midi.*;import android.os.*;
import java.io.IOException;import java.util.*;
/** Lit le piano relié en USB (ou en Bluetooth) : service MIDI d'Android, sinon lecture directe de la prise USB. */
public class Piano{
 public interface Ecoute{void noms(List<String> n);void note(byte[] d,int o,int n);}
 private final Context c;private final Ecoute e;private final Handler h=new Handler(Looper.getMainLooper());private MidiManager m;private final Map<Integer,MidiDevice> ouverts=new HashMap<Integer,MidiDevice>();private final Map<Integer,String> noms=new LinkedHashMap<Integer,String>();private boolean pret;private Thread fil;private volatile boolean fini;private final Map<Integer,MidiInputPort> sorties=new java.util.concurrent.ConcurrentHashMap<Integer,MidiInputPort>();private volatile UsbDeviceConnection prise;private volatile UsbEndpoint vers;
 public Piano(Context c,Ecoute e){this.c=c;this.e=e;}
 public void demarrer(){h.post(new Runnable(){public void run(){
  if(!pret){pret=true;if(c.getPackageManager().hasSystemFeature("android.software.midi"))m=(MidiManager)c.getSystemService(Context.MIDI_SERVICE);
   if(m!=null){m.registerDeviceCallback(new MidiManager.DeviceCallback(){@Override public void onDeviceAdded(MidiDeviceInfo i){ouvrir(i);}@Override public void onDeviceRemoved(MidiDeviceInfo i){noms.remove(i.getId());sorties.remove(i.getId());MidiDevice d=ouverts.remove(i.getId());try{if(d!=null)d.close();}catch(IOException x){}dire();}},h);for(MidiDeviceInfo i:m.getDevices())ouvrir(i);}
   else{BroadcastReceiver r=new BroadcastReceiver(){@Override public void onReceive(Context k,Intent i){usb();}};IntentFilter f=new IntentFilter(c.getPackageName()+".USB");f.addAction(UsbManager.ACTION_USB_DEVICE_ATTACHED);f.addAction(UsbManager.ACTION_USB_DEVICE_DETACHED);c.registerReceiver(r,f);}}
  if(m==null)usb();dire();}});}
 private void dire(){e.noms(new ArrayList<String>(noms.values()));}
 private void ouvrir(final MidiDeviceInfo i){if(i.getOutputPortCount()==0||i.getType()==MidiDeviceInfo.TYPE_VIRTUAL||noms.containsKey(i.getId()))return;
  m.openDevice(i,new MidiManager.OnDeviceOpenedListener(){public void onDeviceOpened(MidiDevice d){if(d==null)return;ouverts.put(i.getId(),d);boolean ok=false;
   for(int p=0;p<i.getOutputPortCount();p++){MidiOutputPort o=d.openOutputPort(p);if(o==null)continue;ok=true;o.connect(new MidiReceiver(){@Override public void onSend(byte[] b,int a,int n,long t){e.note(b,a,n);}});}
   if(ok&&i.getInputPortCount()>0){MidiInputPort q=d.openInputPort(0);if(q!=null)sorties.put(i.getId(),q);}
   if(ok){String s=i.getProperties().getString(MidiDeviceInfo.PROPERTY_NAME);noms.put(i.getId(),s==null?"Piano":s);dire();}}},h);}
 private void usb(){final UsbManager u=(UsbManager)c.getSystemService(Context.USB_SERVICE);if(u==null)return;
  if(fil!=null&&fil.isAlive())return;noms.clear();
  for(final UsbDevice d:u.getDeviceList().values())for(int k=0;k<d.getInterfaceCount();k++){final UsbInterface f=d.getInterface(k);if(f.getInterfaceClass()!=1||f.getInterfaceSubclass()!=3)continue;
   UsbEndpoint x=null,y=null;for(int j=0;j<f.getEndpointCount();j++)if(f.getEndpoint(j).getDirection()==UsbConstants.USB_DIR_IN)x=f.getEndpoint(j);else y=f.getEndpoint(j);if(x==null)continue;
   if(!u.hasPermission(d)){u.requestPermission(d,PendingIntent.getBroadcast(c,0,new Intent(c.getPackageName()+".USB").setPackage(c.getPackageName()),Build.VERSION.SDK_INT>=31?0x02000000:0));return;}
   final UsbDeviceConnection q=u.openDevice(d);if(q==null||!q.claimInterface(f,true))continue;final UsbEndpoint entree=x;vers=y;prise=q;noms.put(d.getDeviceId(),d.getProductName()==null?"Piano USB":d.getProductName());dire();
   fil=new Thread(){public void run(){byte[] b=new byte[512];int vide=0;while(!fini){int n=q.bulkTransfer(entree,b,b.length,300);if(n<0){if(!u.getDeviceList().containsValue(d))break;continue;}
     for(int i=0;i+3<n;i+=4){int t=b[i]&15;if(t>=8&&t<=14)e.note(b,i+1,t==12||t==13?2:3);}}
    prise=null;vers=null;q.close();h.post(new Runnable(){public void run(){noms.clear();dire();}});}};fil.start();return;}
  dire();}
 /** Le piano relié peut-il jouer des notes envoyées par l'application ? */
 public boolean sortie(){return !sorties.isEmpty()||prise!=null&&vers!=null;}
 /** Envoie un message court (note enfoncée ou relâchée) au piano. */
 public synchronized void envoyer(int a,int b,int v){byte[] d={(byte)a,(byte)b,(byte)v};for(MidiInputPort q:sorties.values())try{q.send(d,0,3);}catch(IOException x){}
  UsbDeviceConnection q=prise;UsbEndpoint y=vers;if(sorties.isEmpty()&&q!=null&&y!=null)q.bulkTransfer(y,new byte[]{(byte)((a&255)>>4),d[0],d[1],d[2]},4,100);}
 /** Envoie un message réservé (F0 … F7), par exemple pour les voyants du piano. */
 public synchronized void longMessage(byte[] d){for(MidiInputPort q:sorties.values())try{q.send(d,0,d.length);}catch(IOException x){}
  UsbDeviceConnection q=prise;UsbEndpoint y=vers;if(!sorties.isEmpty()||q==null||y==null)return;
  byte[] b=new byte[(d.length+2)/3*4];for(int i=0,j=0;i<d.length;i+=3,j+=4){int r=d.length-i;b[j]=(byte)(r>3?4:4+r);for(int k=0;k<3&&k<r;k++)b[j+1+k]=d[i+k];}
  q.bulkTransfer(y,b,b.length,200);}
 public void arreter(){fini=true;for(MidiInputPort q:sorties.values())try{q.close();}catch(IOException x){}sorties.clear();for(MidiDevice d:ouverts.values())try{d.close();}catch(IOException x){}ouverts.clear();}
 static String js(List<String> n){StringBuilder s=new StringBuilder("[");for(String x:n)s.append(s.length()>1?",":"").append(org.json.JSONObject.quote(x));return s.append("]").toString();}
 static String js(byte[] d,int o,int n){StringBuilder s=new StringBuilder("[");for(int i=0;i<n;i++)s.append(i>0?",":"").append(d[o+i]&255);return s.append("]").toString();}
}
