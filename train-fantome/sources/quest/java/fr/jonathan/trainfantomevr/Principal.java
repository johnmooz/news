package fr.jonathan.trainfantomevr;
import android.app.*;import android.content.*;import android.graphics.*;import android.net.Uri;import android.os.*;import android.view.*;import android.widget.*;
/** Ouvre le Train fantôme, contenu dans l'application, dans le navigateur du casque : lui seul sait afficher la réalité virtuelle d'une page. */
public class Principal extends Activity{
 private static final String NAV="com.oculus.browser",ADR="http://localhost:"+Serveur.PORT+"/?app=quest";private final Handler h=new Handler();private boolean fait;
 @Override protected void onCreate(Bundle b){super.onCreate(b);startService(new Intent(this,Serveur.class));accueil();}
 private TextView texte(String t,int s,int c){TextView v=new TextView(this);v.setText(t);v.setTextSize(s);v.setTextColor(c);v.setPadding(0,12,0,12);return v;}
 private Button bouton(String t,int c,int e,View.OnClickListener f){Button v=new Button(this);v.setText(t);v.setTextSize(22);v.setAllCaps(false);v.setTextColor(e);v.setBackgroundColor(c);v.setPadding(40,28,40,28);v.setOnClickListener(f);LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2);p.setMargins(0,20,0,0);v.setLayoutParams(p);return v;}
 private void accueil(){LinearLayout l=new LinearLayout(this);l.setOrientation(LinearLayout.VERTICAL);l.setPadding(70,50,70,50);l.addView(texte("Train fantôme",44,0xffffcf3a));l.addView(texte("L'attraction s'ouvre dans le navigateur du casque. Appuie sur « Entrer en VR », puis sur la gâchette pour lancer le train. Internet ne sert qu'aux parties à plusieurs.",20,0xfffff4e8));
  l.addView(bouton("Ouvrir le train fantôme",0xffffcf3a,0xff300000,new View.OnClickListener(){public void onClick(View v){lancer();}}));l.addView(bouton("Arrêter le jeu et fermer",0xff5a1020,Color.WHITE,new View.OnClickListener(){public void onClick(View v){startService(new Intent(Principal.this,Serveur.class).setAction("stop"));finish();}}));
  ScrollView s=new ScrollView(this);s.setBackgroundColor(0xff1a0610);s.addView(l);setContentView(s);attendre();}
 private void attendre(){h.postDelayed(new Runnable(){int n=0;public void run(){if(Serveur.pret){if(!fait){fait=true;lancer();}}else if(n++<60)h.postDelayed(this,150);else Toast.makeText(Principal.this,"Le jeu n'a pas pu démarrer. Ferme l'application puis relance-la.",Toast.LENGTH_LONG).show();}},150);}
 private void lancer(){startService(new Intent(this,Serveur.class));Intent i=new Intent(Intent.ACTION_VIEW,Uri.parse(ADR)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);try{startActivity(new Intent(i).setPackage(NAV));}catch(ActivityNotFoundException e){try{startActivity(i);}catch(ActivityNotFoundException x){Toast.makeText(this,"Aucun navigateur trouvé.",Toast.LENGTH_LONG).show();}}}
}
