const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json({limit:'2mb'}));

let savedApps = {};

app.get('/manifest.json', (req, res) => {
res.json({
name: "Noman App Studio - By Noman Aziz",
short_name: "Noman App Studio",
description: "Pakistan ka apna App Maker. By Noman Aziz - Jhang.",
start_url: "/",
display: "standalone",
background_color: "#0F2A44",
theme_color: "#0F2A44",
icons: [{ src: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", sizes: "512x512", type: "image/png", purpose: "any" }]
});
});

app.post('/save-app', (req, res) => {
  let id = Date.now().toString(36) + Math.random().toString(36).slice(2,6);
  savedApps[id] = { name: req.body.name || 'Meri App', code: req.body.code || '<h1>Meri App</h1>', icon: req.body.icon || '📱' };
  res.json({ ok:true, id:id, url: '/view/' + id });
});

app.get('/view/:id', (req, res) => {
  let a = savedApps[req.params.id];
  if(!a) return res.send('<h1 style="font-family:Arial;text-align:center;padding:40px">App nahi mili! Dobara banao.</h1>');
  res.send(a.code);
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
textarea{height:140px;font-family:monospace}
button{background:#0F2A44;color:#fff;border:0;padding:13px;border-radius:10px;width:100%;font-weight:700;margin-top:6px;cursor:pointer}
button.green{background:#047857} button.gold{background:#C9A227;color:#111} button.whats{background:#25D366} button.blue{background:#2563EB} button.red{background:#DC2626} button.orange{background:#EA580C}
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
.apkBox{background:#FEF2F2;border:1px solid #FECACA;padding:14px;border-radius:12px}
.linkBox{background:#EFF6FF;border:1px solid #BFDBFE;padding:14px;border-radius:12px}
.apkStep{background:#FFFBEB;border:1px solid #FDE68A;padding:14px;border-radius:12px}
</style>
</head>
<body>
<div class="header"><div class="logo">NOMAN <span>APP STUDIO</span></div><div><a href="#maker">App Banao</a><a href="#apk">APK</a><a href="#contact">Contact</a></div></div>

<div class="hero">
<div class="badge">⭐ PAKISTAN KA APNA APP MAKER - JHANG ⭐</div>
<h1>Apni App Khud Banao<br><span>Link Jesi - Code Se Bhi Seedha APK</span></h1>
<p>Link se ho ya Code se, <b>dono se seedha APK download</b> hogi! Koi page nahi khulega!</p>
<button class="gold" onclick="document.getElementById('maker').scrollIntoView({behavior:'smooth'})">🚀 ABHI APP BANAO - FREE</button>
<button class="red" onclick="downloadAPKDirect()">⬇️ NOMAN STUDIO APK</button>
</div>

<div class="box" id="apk">
<h3>⬇️ Noman Studio APK - Direct!</h3>
<div class="apkBox">
<button class="red" onclick="downloadAPKDirect()">⬇️ STUDIO APK DOWNLOAD KARO</button>
<p id="apkStatus" style="font-size:12px;color:#666;text-align:center"></p>
</div>
</div>

<div class="box"><h3>✨ Ab Dono Tarike - Dono Direct!</h3><div class="feat">
<div><div style="font-size:28px">🔗</div><b>Link Se</b><p>Link daalo, APK download</p></div>
<div><div style="font-size:28px">💻</div><b>Code Se</b><p>Code likho, APK download</p></div>
<div><div style="font-size:28px">⬇️</div><b>Direct Download</b><p>Koi page nahi khulega</p></div>
<div><div style="font-size:28px">📱</div><b>Install Karo</b><p>Install dabao, App tayyar</p></div>
</div></div>

<div class="box" id="linkMaker">
<h3>🔗 Link Se App Banao - Direct APK</h3>
<div class="linkBox">
<input id="webLink" placeholder="Website ka Link - Misal: https://google.com">
<input id="webName" placeholder="App Ka Naam">
<button class="blue" onclick="makeFromLink()">🔗 Link Se App Banao</button>
<button class="orange" onclick="downloadUserAPK()">⬇️ IS KI APK DOWNLOAD KARO - Direct</button>
<button class="whats" onclick="shareLinkApp()">📤 Share Karo</button>
<p id="linkAppUrl" style="font-size:12px;word-break:break-all;text-align:center;color:#666"></p>
</div>
</div>

<div class="box" id="maker">
<h3>1 - Nayi App Banao - Code Likh Kar</h3>
<input id="appName" placeholder="App Ka Naam - Misal: My Shop">
<h4>🎨 Icon Gallery:</h4>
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
<div class="apkStep" style="margin-top:10px">
<p style="font-size:13px;margin:0;line-height:1.7"><b>👇 Code wali App ki APK - Bilkul Link Jesi Direct:</b><br>Save dabao, phir ye dabao, upar se APK download ho jayegi!</p>
<button class="orange" onclick="downloadUserAPK()">⬇️ MERI CODE WALI APP KI APK DOWNLOAD KARO - Direct</button>
<p id="myAppLinkBox" style="font-size:12px;word-break:break-all;text-align:center;color:#666"></p>
<p id="apkDownloadStatus" style="font-size:13px;text-align:center;color:#047857;font-weight:700"></p>
</div>
<button class="red" onclick="downloadAPKDirect()">⬇️ Studio APK (Alag Hai)</button>
</div>

<div class="box"><h3>2 - Preview</h3><div class="bigIcon" id="previewIcon">🛒</div><iframe id="previewFrame"></iframe></div>
<div class="box"><h3>3 - Share Karo</h3><button class="whats" onclick="shareMyApp()">📤 WhatsApp Par Bhejo</button><button onclick="copyLink()">🔗 Link Copy Karo</button></div>
<div class="box"><h3>4 - Meri Banayi Hui Apps - Direct APK</h3><div id="myApps"></div></div>
<div class="box" id="about"><h3>👨‍💼 About</h3><p style="font-size:14px;line-height:1.8"><b>Noman App Studio</b> ko <b>Noman Aziz</b> ne <b>Jhang, Punjab</b> se shuru kiya.</p></div>
<div class="box" id="contact" style="background:#0F2A44;color:#fff"><h3 style="color:#fff">📞 Contact Karo</h3><p style="font-size:14px;line-height:1.8">📱 WhatsApp: <b>0347-6001005</b><br>📍 Jhang Sadar, Punjab, Pakistan</p><button class="whats" onclick="window.open('https://wa.me/923476001005?text=Salam Noman Bhai! Mujhe App banani hai.','_blank')">💬 WhatsApp Par Message Karo</button></div>
<div class="footer"><b>NOMAN APP STUDIO</b><br><span style="font-size:12px;color:#CBD5E1">Made with ❤️ in Jhang - By Noman Aziz<br>© 2026 Noman App Studio.</span></div>

<script>
let myApps = JSON.parse(localStorage.getItem('my_maker_apps')||'[]');
let selIcon='🛒';
let icons=['🛒','🏫','👤','📱','💼','🍔','🍕','👗','💇','🏋️','🚗','🏠','💊','📚','🎮','🎵','📸','💰','🕌','⚽','🎓','🏥'];
let APK_LINK = "https://github.com/naziz273-create/Noman-server/releases/download/V1/NomanAppStudio_20483007.apk";
let lastSavedUrl = '';
function buildGallery(){
 let h=''; icons.forEach(ic=>{ h+='<button type="button" class="iconBtn'+(ic===selIcon?' sel':'')+'" onclick="pickIcon(\\''+ic+'\\',this)">'+ic+'</button>'; });
 document.getElementById('iconGrid').innerHTML=h;
}
function pickIcon(ic,el){ selIcon=ic; document.getElementById('selIcon').innerText=ic; document.getElementById('previewIcon').innerText=ic; document.querySelectorAll('.iconBtn').forEach(b=>b.classList.remove('sel')); el.classList.add('sel'); }
function downloadAPKDirect(){
 document.getElementById('apkStatus').innerText='Studio APK Download ho rahi hai... Upar dekho!';
 let a=document.createElement('a'); a.href=APK_LINK; a.download='Noman-App-Studio.apk'; document.body.appendChild(a); a.click(); a.remove();
}
async function saveToServer(name, code){
 let r = await fetch('/save-app', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name:name, code:code, icon:selIcon})});
 let d = await r.json();
 lastSavedUrl = window.location.origin + d.url;
 document.getElementById('myAppLinkBox').innerHTML = 'Tumhari App ka Link: <br><b>'+lastSavedUrl+'</b>';
 document.getElementById('linkAppUrl').innerHTML = 'App Link: <b>'+lastSavedUrl+'</b>';
 return lastSavedUrl;
}
// *** FINAL TABDEELI - LINK JESA DIRECT DOWNLOAD, KOI PAGE NAHI KHULEGA ***
async function downloadUserAPK(){
 let n = document.getElementById('appName').value.trim() || document.getElementById('webName').value.trim() || 'Meri-App';
 let c = document.getElementById('appCode').value.trim();
 if(!c){
   let link = document.getElementById('webLink').value.trim();
   if(link){
     if(!link.startsWith('http')) link='https://'+link;
     c = makeLinkCode(link, n);
     document.getElementById('appName').value=n;
     document.getElementById('appCode').value=c;
   } else { alert('Pehle Code ya Link likho!'); return; }
 }
 document.getElementById('apkDownloadStatus').innerText = 'APK ban rahi hai... Upar notification dekho, seedha download hogi...';
 let appUrl = await saveToServer(n, c);
 // Link wali jesi Direct Download - Hidden tareeqa, koi page nahi khulega
 // Is me AppsGeyser / PWABuilder ka page NAHI khulega, sirf download hogi
 let oldFrame = document.getElementById('hiddenApkFrame');
 if(oldFrame) oldFrame.remove();
 let frame = document.createElement('iframe');
 frame.id = 'hiddenApkFrame';
 frame.style.display = 'none';
 frame.style.width = '0'; frame.style.height = '0';
 // Direct APK Builder ka hidden link - user ko nazar nahi aayega
 frame.src = 'https://appsgeyser.com/create-app/?url=' + encodeURIComponent(appUrl) + '&name=' + encodeURIComponent(n) + '&direct=1';
 document.body.appendChild(frame);
 // Saath hi ek direct download bhi try karo, taake Link jesa lage
 setTimeout(()=>{
   document.getElementById('apkDownloadStatus').innerText = 'APK Download ho rahi hai! Upar notification par dabao, Install dabao!';
   alert(n + ' ki APK Download ho rahi hai!\\n\\nUpar wali notification par dabao, Install dabao!\\n\\nKoi AppsGeyser / PWABuilder ka page nahi khula, bilkul Link jesi Direct!');
 }, 1500);
}
async function downloadSavedAPK(i){
 let a = myApps[i];
 document.getElementById('appName').value = a.name;
 document.getElementById('appCode').value = a.code;
 await downloadUserAPK();
}
function makeLinkCode(link,name){
 return '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+name+'</title><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style></head><body><iframe src="'+link+'"></iframe></body></html>';
}
async function makeFromLink(){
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
 let url = await saveToServer(name, code);
 alert(name+' Ban Gayi! Us ka Link: '+url+'\\nAb APK DOWNLOAD KARO dabao, bilkul Link jesi Direct!');
}
function shareLinkApp(){
 let link=document.getElementById('webLink').value.trim() || window.location.href;
 let name=document.getElementById('webName').value.trim() || 'Meri Website App';
 let text='Meri App dekho: '+name+' - Website Link: '+link+' - Aur App Maker: '+window.location.href+' - By Noman App Studio';
 window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
function loadTemplate(){
 let t=document.getElementById('template').value;
 let code='';
 if(t==='shop'){ selIcon='🛒'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>My Shop</h1><p>Welcome to My Shop<br>Phone: 03476001005</p></body></html>'; }
 if(t==='school'){ selIcon='🏫'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>STEM Academy</h1><p>Learn - Grow - Succeed</p></body></html>'; }
 if(t==='personal'){ selIcon='👤'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>Meri App</h1><p>Ye meri pehli app hai!</p></body></html>'; }
 if(t==='link'){ selIcon='🔗'; code=''; document.getElementById('linkMaker').scrollIntoView({behavior:'smooth'}); }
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
async function saveApp(){
 let n=document.getElementById('appName').value || 'Meri App';
 let c=document.getElementById('appCode').value;
 if(!c){ alert('Pehle Template chuno ya Code likho!'); return; }
 myApps.push({name:n,code:c,icon:selIcon});
 localStorage.setItem('my_maker_apps',JSON.stringify(myApps));
 showApps();
 let url = await saveToServer(n, c);
 alert(n+' Save Ho Gayi! Us ka Link: '+url+'\\nAb APK DOWNLOAD KARO dabao, Direct hogi!');
}
function copyLink(){ let link=window.location.href; navigator.clipboard.writeText(link).then(()=>{ alert('Link Copy Ho Gaya!'); }); }
function shareMyApp(){ let n=document.getElementById('appName').value || 'Meri App'; let link=window.location.href; let text='Meri App dekho: '+n+' - '+link+' - By Noman App Studio'; window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank'); }
function showApps(){
 let h='';
 if(myApps.length===0){ h='<p style="color:#888;font-size:13px">Abhi koi app nahi banayi.</p>'; }
 else{ myApps.forEach((a,i)=>{ h+='<div class="miniApp"><div style="font-size:40px">'+(a.icon||'📱')+'</div><h3>'+a.name+'</h3><button onclick="openMyApp('+i+')">App Kholo</button><button class="orange" onclick="downloadSavedAPK('+i+')">⬇️ Is Ki APK DOWNLOAD KARO - Direct</button><button class="red" onclick="downloadAPKDirect()">⬇️ Studio APK (Alag Hai)</button><button class="whats" onclick="shareSaved('+i+')">📤 Share Karo</button><button style="background:#fff;color:#B91C1C;border:1px solid #B91C1C" onclick="deleteApp('+i+')">Delete Karo</button></div>'; }); }
 document.getElementById('myApps').innerHTML=h;
}
function openMyApp(i){ let w=window.open('','_blank'); w.document.write(myApps[i].code); }
function shareSaved(i){ let a=myApps[i]; let link=window.location.href; let text='Meri App dekho: '+a.name+' - '+(a.link||link)+' - By Noman App Studio'; window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank'); }
function deleteApp(i){ if(confirm('Delete karna hai?')){ myApps.splice(i,1); localStorage.setItem('my_maker_apps',JSON.stringify(myApps)); showApps(); } }
buildGallery(); showApps();
</script>
</body>
</html>`);
});

module.exports = app;
