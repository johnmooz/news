adb logcat -c
adb install -r pianola/Pianola_Android.apk; adb install -r pianola/Pianola_Quest.apk
adb shell am start -W -n fr.jonathan.pianola/.Principal; sleep 25
adb exec-out screencap -p > essai/a1.png
S=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${S%x*}; H=${S#*x}
adb shell input swipe $((W/2)) $((H*8/10)) $((W/2)) $((H*2/10)) 300; sleep 2; adb exec-out screencap -p > essai/a2.png
adb shell input tap $((W/4)) $((H*37/100)); sleep 2; adb shell input tap $((W/3)) $((H*45/100)); sleep 4; adb exec-out screencap -p > essai/a3.png
adb shell input keyevent 4; sleep 2; adb exec-out screencap -p > essai/a4.png
adb shell dumpsys activity activities | grep -m2 -i pianola > essai/activite.txt
adb shell am start -W -n fr.jonathan.pianolara/.Principal; sleep 6; adb exec-out screencap -p > essai/q1.png
adb forward tcp:8656 tcp:8656; curl -sI "http://localhost:8656/?app=quest" > essai/serveur.txt; curl -s http://localhost:8656/ra.js | md5sum >> essai/serveur.txt; md5sum pianola/jeu/ra.js >> essai/serveur.txt; timeout 20 curl -sN http://localhost:8656/piano >> essai/serveur.txt
adb logcat -d | grep -iE 'AndroidRuntime|FATAL|chromium|pianola' | tail -80 > essai/log.txt
