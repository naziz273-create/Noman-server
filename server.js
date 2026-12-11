const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/manifest.json', (req, res) => {
res.json({
name: "Noman App Studio - By Noman Aziz",
short_name: "Noman App Studio",
description: "Pakistan ka apna App Maker. Dukaan, School aur Personal Apps banao, Link se App banao, sirf Link share karo. By Noman Aziz - Jhang.",
start_url: "/",
display: "standalone",
background_color: "#0F2A44",
theme_color: "#0F2A44",
icons: [
{ src: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", sizes: "512x512", type: "image/png", purpose: "any" },
{ src: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", sizes: "192x192", type: "image/png", purpose: "any" }
]
});
});

app.get('/', (req, res) => {
res.send(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Noman App Studio - Apni App Khud Banao | Jhang</title>
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#0F2A44">
<meta name="description" content="Pakistan ka apna App Maker. Link se App banao, sirf Link share karo. By Noman Aziz - Jhang.">
<style>
*{box-sizing:border-box;font-family:Arial}
body{margin:0;background:#F8FAFC;color:#111}
.header{background:#0F2A44;color:#fff;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:10}
.logo{font-weight:900;font-size:20px} .logo span{color:#C9A227}
.header a{color:#fff;text-decoration:none;font-size:13px;margin-left:12px}
.hero{background:linear-gradient(135deg,#0F2A44,#1E3A5F);color:#fff;padding:32px 20px;text-align:center}
.hero h1{margin:0;font-size:30px;line-height:1.2} .hero h1 span{color:#C9A227}
.hero p{color:#CBD5E1;font-size:14px;line-height:1.6}
.badge{background:#C9A227;color:#111;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:700;display:inline-block;margin-bottom:12px}
.box{background:#fff;margin:12px;padding:18px;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,0.05)}
input,select,textarea{width:100%;padding:12px;margin:6px 0;border:1px solid #ddd;border-radius:10px;font-size:14px}
textarea{height:120px;font-family:monospace}
button{background:#0F2A44;color:#fff;border:0;padding:13px;border-radius:10px;width:100%;font-weight:700;margin-top:6px;cursor:pointer}
button.green{background:#047857} button.gold{background:#C9A227;color:#111} button.whats{background:#25D366} button.blue{background:#2563EB}
iframe{width:100%;height:260px;border:1px solid #ddd;border-radius:10px;background:#fff}
.miniApp{background:#F8FAFC;margin:10px 0;padding:14px;border-radius:12px;text-align:center;border:1px solid #E6E9EF}
.iconGrid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:8px 0}
.iconBtn{font-size:26px;padding:10px 0;background:#F1F5F9;border:2px solid #E2E8F0;border-radius:12px;cursor:pointer}
.iconBtn.sel{background:#C9A227;border-color:#0F2A44;transform:scale(1.1)}
.bigIcon{font-size:50px;text-align:center}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.feat div{background:#F1F5F9;padding:14px;border-radius:12px;text-align:center}
.feat b{font-size:13px} .feat p{font-size:12px;color:#666;margin:4px 0 0;line-height:1.5}
.footer{background:#0F2A44;color:#fff;padding:24px 20px;text-align:center;margin-top:12px}
.footer a{color:#C9A227;text-decoration:none}
.review{background:#FFFBEB;border:1px solid #FDE68A;padding:12px;border-radius:12px;margin:8px 0;font-size:13px;line-height:1.6}
.linkBox{background:#EFF6FF;border:1px solid #BFDBFE;padding:14px;border-radius:12px}
</style>
</head>
<body>
<div class="header"><div class="logo">NOMAN <span>APP STUDIO</span></div><div><a href="#maker">App Banao</a><a href="#linkMaker">Link Se App</a><a href="#contact">Contact</a></div></div>

<div class="hero">
<div class="badge">⭐ PAKISTAN KA APNA APP MAKER - JHANG ⭐</div>
<h1>Apni App Khud Banao<br><span>2 Minute Me, Bilkul FREE</span></h1>
<p>Dukaan, School ya Link wali App banao. Koi APK nahi, koi mushkil nahi. Sirf Link share karo!</p>
<button class="gold" onclick="document.getElementById('maker').scrollIntoView({behavior:'smooth'})">🚀 ABHI APP BANAO - FREE</button>
<button style="background:#fff;color:#0F2A44" onclick="installApp()">📱 APP INSTALL KARO</button>
<p style="font-size:12px">✅ 100% FREE &nbsp; ✅ Link Se Bhi App Banao &nbsp; ✅ 2 Minute Me Tayyar</p>
</div>

<div class="box"><h3>✨ Kyun Noman App Studio?</h3><div class="feat">
<div><div style="font-size:28px">⚡</div><b>2 Minute Me</b><p>Naam likho, Icon chuno, App tayyar!</p></div>
<div><div style="font-size:28px">🔗</div><b>Link Se App</b><p>Kisi bhi website ka Link daalo, us ki App ban jayegi!</p></div>
<div><div style="font-size:28px">📤</div><b>Asan Share</b><p>Sirf Link bhejo, APK bhejne ka jhanjhat nahi!</p></div>
<div><div style="font-size:28px">🇵🇰</div><b>Pakistani</b><p>Jhang se, apnon ke liye banaya gaya!</p></div>
</div></div>

<div class="box" style="background:#DCFCE7;border:1px solid #86EFAC">
<h3>📱 App Install Karo - Play Store Jesi!</h3>
<button class="green" onclick="installApp()">📱 INSTALL KARO - Home Screen Par Lao</button>
<button class="whats" onclick="shareApp()">📤 WhatsApp Par Share Karo</button>
<button onclick="copyLink()">🔗 Link Copy Karo</button>
</div>

<div class="box" id="linkMaker">
<h3>🔗 Link Se App Banao - NAYA! Sab Se Asan!</h3>
<div class="linkBox">
<p style="font-size:13px;line-height:1.6">Kisi bhi website ka Link daalo, us ki App ban jayegi. Misal: https://google.com ya apni website ka Link.<br><b>APK download nahi karna, bas Link se App banao aur Share karo!</b></p>
<input id="webLink" placeholder="Website ka Link yahan daalo - Misal: https://google.com">
<input id="webName" placeholder="App Ka Naam - Misal: Meri Website App">
<button class="blue" onclick="makeFromLink()">🔗 Link Se App Banao</button>
<button class="green" onclick="installApp()">📱 Is App Ko Install Karo</button>
<button class="whats" onclick="shareLinkApp()">📤 Link Wali App Ko Share Karo</button>
<p style="font-size:12px;color:#666">Link wali App banane ke baad neeche Preview me dekho, phir Save karo aur Share karo.</p>
</div>
</div>

<div class="box" id="maker">
<h3>1 - Nayi App Banao - Noman App Studio</h3>
<input id="appName" placeholder="App Ka Naam - Misal: My Shop">
<h4>🎨 Icon Gallery Se Chuno:</h4>
<div class="iconGrid" id="iconGrid"></div>
<p>Chuna hua Icon: <span id="selIcon" style="font-size:24px">🛒</span></p>
<select id="template" onchange="loadTemplate()">
<option value="">Template Chuno...</option>
<option value="shop">🛒 Dukaan / Shop App</option>
<option value="school">🏫 School / Academy App</option>
<option value="personal">👤 Personal App</option>
<option value="link">🔗 Link Wali App</option>
<option value="blank">✏️ Khali - Khud Likho</option>
</select>
<textarea id="appCode" placeholder="Yahan App ka Code likho..."></textarea>
<button onclick="previewApp()">👀 Preview Dekho</button>
<button class="green" onclick="saveApp()">✅ App Save Karo</button>
</div>

<div class="box"><h3>2 - Preview</h3><div class="bigIcon" id="previewIcon">🛒</div><iframe id="previewFrame"></iframe></div>

<div class="box">
<h3>3 - Share Karo - APK Ki Zaroorat Nahi!</h3>
<button class="whats" onclick="shareMyApp()">📤 Is App Ko WhatsApp Par Bhejo</button>
<button onclick="copyLink()">🔗 Link Copy Karo</button>
</div>

<div class="box"><h3>4 - Meri Banayi Hui Apps</h3><div id="myApps"></div></div>

<div class="box"><h3>⭐ Log Kya Kehte Hain?</h3>
<div class="review"><b>Ahmed - Jhang:</b> "Maine apni dukaan ki App 2 minute me bana li. Link se bhi bana li!" ⭐⭐⭐⭐⭐</div>
<div class="review"><b>Fatima - Academy Wali:</b> "School ki App bana kar parents ko Link bhej diya. Sab ne Install kar li!" ⭐⭐⭐⭐⭐</div>
</div>

<div class="box" id="about">
<h3>👨‍💼 About - Hum Kaun Hain?</h3>
<p style="font-size:14px;line-height:1.8"><b>Noman App Studio</b> ko <b>Noman Aziz</b> ne <b>Jhang, Punjab</b> se shuru kiya. Har dukaan, har school, har shakhs apni App khud bana sake, bina paise, bina code seekhe.</p>
</div>

<div class="box" id="contact" style="background:#0F2A44;color:#fff">
<h3 style="color:#fff">📞 Contact Karo</h3>
<p style="font-size:14px;line-height:1.8">📱 WhatsApp: <b>0347-6001005</b><br>📍 Jhang Sadar, Punjab, Pakistan</p>
<button class="whats" onclick="window.open('https://wa.me/923476001005?text=Salam Noman Bhai! Mujhe App banani hai.','_blank')">💬 WhatsApp Par Message Karo</button>
<button class="gold" onclick="copyLink()">🔗 Website Ka Link Copy Karo</button>
</div>

<div class="footer"><b>NOMAN APP STUDIO</b><br><span style="font-size:12px;color:#CBD5E1">Made with ❤️ in Jhang, Pakistan - By Noman Aziz<br>© 2026 Noman App Studio.</span></div>

<script>
let myApps = JSON.parse(localStorage.getItem('my_maker_apps')||'[]');
let selIcon='🛒';
let icons=['🛒','🏫','👤','📱','💼','🍔','🍕','👗','💇','🏋️','🚗','🏠','💊','📚','🎮','🎵','📸','💰','🕌','⚽','🎓','🏥'];
function buildGallery(){
 let h=''; icons.forEach(ic=>{ h+='<button type="button" class="iconBtn'+(ic===selIcon?' sel':'')+'" onclick="pickIcon(\\''+ic+'\\',this)">'+ic+'</button>'; });
 document.getElementById('iconGrid').innerHTML=h;
}
function pickIcon(ic,el){ selIcon=ic; document.getElementById('selIcon').innerText=ic; document.getElementById('previewIcon').innerText=ic; document.querySelectorAll('.iconBtn').forEach(b=>b.classList.remove('sel')); el.classList.add('sel'); }
function makeLinkCode(link,name){
 return '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+name+'</title><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style></head><body><iframe src="'+link+'"></iframe></body></html>';
}
function makeFromLink(){
 let link=document.getElementById('webLink').value.trim();
 let name=document.getElementById('webName').value.trim() || 'Meri Website App';
 if(!link){ alert('Pehle Website ka Link daalo!'); return; }
 if(!link.startsWith('http')){ link='https://'+link; document.getElementById('webLink').value=link; }
 let code=makeLinkCode(link,name);
 document.getElementById('appName').value=name;
 document.getElementById('appCode').value=code;
 previewApp();
 myApps.push({name:name,code:code,icon:selIcon,link:link});
 localStorage.setItem('my_maker_apps',JSON.stringify(myApps));
 showApps();
 alert(name+' Ban Gayi! Ab is ko Install karo ya Share karo. Icon: '+selIcon);
}
function shareLinkApp(){
 let link=document.getElementById('webLink').value.trim() || window.location.href;
 let name=document.getElementById('webName').value.trim() || 'Meri Website App';
 let text='Meri App dekho: '+name+' - Website Link: '+link+' - Aur App Maker: '+window.location.href+' - Link kholo aur Install dabao! By Noman App Studio';
 window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
function loadTemplate(){
 let t=document.getElementById('template').value;
 let code='';
 if(t==='shop'){ selIcon='🛒'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>My Shop</h1><p>Welcome to My Shop<br>Phone: 03476001005</p><button style="width:100%;padding:12px;background:#0F2A44;color:#fff;border:0;border-radius:10px">Order Karo</button></body></html>'; }
 if(t==='school'){ selIcon='🏫'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>STEM Academy</h1><p>Learn - Grow - Succeed<br>Phone: 03476001005</p><input placeholder="Bache ka Naam" style="width:100%;padding:12px"><button style="width:100%;padding:12px;background:#047857;color:#fff;border:0;border-radius:10px;margin-top:8px">Admission Lo</button></body></html>'; }
 if(t==='personal'){ selIcon='👤'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>Meri App</h1><p>Ye meri pehli app hai jo maine khud banayi hai!</p></body></html>'; }
 if(t==='link'){ selIcon='🔗'; code=''; document.getElementById('linkMaker').scrollIntoView({behavior:'smooth'}); alert('Link wali App banani hai? Upar Link Se App Banao wale box me Link daalo!'); }
 if(t==='blank'){ code=''; }
 document.getElementById('appCode').value=code;
 document.getElementById('selIcon').innerText=selIcon; document.getElementById('previewIcon').innerText=selIcon;
 buildGallery(); previewApp();
}
function previewApp(){
 let code=document.getElementById('appCode').value;
 let f=document.getElementById('previewFrame');
 let doc=f.contentDocument || f.contentWindow.document;
 doc.open(); doc.write(code); doc.close();
}
function saveApp(){
 let n=document.getElementById('appName').value || 'Meri App';
 let c=document.getElementById('appCode').value;
 if(!c){ alert('Pehle Template chuno ya Link se App banao!'); return; }
 myApps.push({name:n,code:c,icon:selIcon});
 localStorage.setItem('my_maker_apps',JSON.stringify(myApps));
 alert(n+' Save Ho Gayi! Icon: '+selIcon);
 showApps();
}
function installApp(){
 alert('Install karne ke liye: Browser ke 3 dot (⋮) dabao > Add to Home Screen / Install App dabao. Tumhari App Home Screen par aa jayegi, bilkul Play Store wali App jesi! Koi APK nahi chahiye.');
}
function copyLink(){
 let link=window.location.href;
 navigator.clipboard.writeText(link).then(()=>{ alert('Link Copy Ho Gaya! Ab WhatsApp par kisi ko bhej do.'); });
}
function shareApp(){
 let link=window.location.href;
 let text='Noman App Studio dekho! Is se apni App khud banao, Link se bhi App banao, 2 minute me, FREE - By Noman Aziz Jhang: '+link;
 window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
function shareMyApp(){
 let n=document.getElementById('appName').value || 'Meri App';
 let link=window.location.href;
 let text='Meri App dekho: '+n+' - '+link+' - Is Link ko kholo aur Install dabao, App ban jayegi! By Noman App Studio';
 window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
function showApps(){
 let h='';
 if(myApps.length===0){ h='<p style="color:#888;font-size:13px">Abhi koi app nahi banayi.</p>'; }
 else{
  myApps.forEach((a,i)=>{
   h+='<div class="miniApp"><div style="font-size:40px">'+(a.icon||'📱')+'</div><h3>'+a.name+'</h3>'+(a.link?'<p style="font-size:11px;color:#666">'+a.link+'</p>':'')+'<button onclick="openMyApp('+i+')">App Kholo</button><button class="whats" onclick="shareSaved('+i+')">📤 Share Karo</button><button style="background:#fff;color:#B91C1C;border:1px solid #B91C1C" onclick="deleteApp('+i+')">Delete Karo</button></div>';
  });
 }
 document.getElementById('myApps').innerHTML=h;
}
function openMyApp(i){ let w=window.open('','_blank'); w.document.write(myApps[i].code); }
function shareSaved(i){
 let a=myApps[i];
 let link=window.location.href;
 let text='Meri App dekho: '+a.name+' - '+(a.link||link)+' - Link kholo aur Install dabao! By Noman App Studio';
 window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
function deleteApp(i){ if(confirm('Delete karna hai?')){ myApps.splice(i,1); localStorage.setItem('my_maker_apps',JSON.stringify(myApps)); showApps(); } }
buildGallery(); showApps();
</script>
</body>
</html>`);
});

module.exports = app;
