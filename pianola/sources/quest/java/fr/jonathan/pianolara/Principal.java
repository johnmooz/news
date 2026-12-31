package fr.jonathan.pianolara;
import android.app.*;import android.content.*;import android.graphics.*;import android.net.Uri;import android.os.*;import android.view.*;import android.widget.*;
/** Ouvre Pianola, contenu dans l'application, dans le navigateur du casque : lui seul sait afficher la réalité augmentée d'une page. */
public class Principal extends Activity{
 private static final String NAV="com.oculus.browser",ADR="http://localhost:"+Serveur.PORT+"/?app=quest&ra=1";private final Handler h=new Handler();private boolean fait;
 @Override protected void onCreate(Bundle b){super.onCreate(b);startService(new Intent(this,Serveur.class));accueil();}
 private TextView texte(String t,int s,int c){TextView v=new TextView(this);v.setText(t);v.setTextSize(s);v.setTextColor(c);v.setPadding(0,12,0,12);return v;}
 private Button bouton(String t,int c,int e,View.OnClickListener f){Button v=new Button(this);v.setText(t);v.setTextSize(22);v.setAllCaps(false);v.setTextColor(e);v.setBackgroundColor(c);v.setPadding(40,28,40,28);v.setOnClickListener(f);LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2);p.setMargins(0,20,0,0);v.setLayoutParams(p);return v;}
 private void accueil(){LinearLayout l=new LinearLayout(this);l.setOrientation(LinearLayout.VERTICAL);l.setPadding(70,50,70,50);l.addView(texte("Pianola",44,0xfff2b632));l.addView(texte("Pianola s'ouvre dans le navigateur du casque. Choisis un morceau, puis « Réalité augmentée ». Si ton piano est relié en USB au casque, accepte l'accès quand il est demandé.",20,0xfffff6df));
  l.addView(bouton("Ouvrir Pianola",0xfff2b632,0xff2a0c14,new View.OnClickListener(){public void onClick(View v){lancer();}}));l.addView(bouton("Arrêter et fermer",0xff6d1a30,Color.WHITE,new View.OnClickListener(){public void onClick(View v){startService(new Intent(Principal.this,Serveur.class).setAction("stop"));finish();}}));
  ScrollView s=new ScrollView(this);s.setBackgroundColor(0xff3b0a18);s.addView(l);setContentView(s);attendre();}
 private void attendre(){h.postDelayed(new Runnable(){int n=0;public void run(){if(Serveur.pret){if(!fait){fait=true;lancer();}}else if(n++<60)h.postDelayed(this,150);else Toast.makeText(Principal.this,"Pianola n'a pas pu démarrer. Ferme l'application puis relance-la.",Toast.LENGTH_LONG).show();}},150);}
 private void lancer(){startService(new Intent(this,Serveur.class));Intent i=new Intent(Intent.ACTION_VIEW,Uri.parse(ADR)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);try{startActivity(new Intent(i).setPackage(NAV));}catch(ActivityNotFoundException e){try{startActivity(i);}catch(ActivityNotFoundException x){Toast.makeText(this,"Aucun navigateur trouvé.",Toast.LENGTH_LONG).show();}}}
}
