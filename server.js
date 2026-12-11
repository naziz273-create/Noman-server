const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

// Manifest - Ye APK banane ke liye ID Card hai
app.get('/manifest.json', (req, res) => {
res.json({
name: "My App Maker - By Noman",
short_name: "App Maker",
description: "Apni App Khud Banao - By Noman Aziz Jhang. Dukaan, School aur Personal Apps banao, Download karo aur APK banao.",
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
<title>My App Maker - By Noman</title>
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#0F2A44">
<meta name="description" content="Apni App Khud Banao - By Noman Aziz Jhang. Dukaan, School aur Personal Apps banao, Download karo aur APK banao.">
<style>
*{box-sizing:border-box;font-family:Arial}
body{margin:0;background:#F2F4F7}
.header{background:#0F2A44;color:#fff;padding:22px;text-align:center;border-bottom:4px solid #C9A227}
.header h1{margin:0;font-size:24px}
.header p{color:#C9A227;font-size:13px}
.box{background:#fff;margin:12px;padding:16px;border-radius:14px}
input,select,textarea{width:100%;padding:12px;margin:6px 0;border:1px solid #ddd;border-radius:10px;font-size:14px}
textarea{height:140px;font-family:monospace}
button{background:#0F2A44;color:#fff;border:0;padding:13px;border-radius:10px;width:100%;font-weight:700;margin-top:6px}
button.green{background:#047857}
button.gold{background:#C9A227;color:#111}
button.orange{background:#EA580C}
button.purple{background:#7C3AED}
button.blue{background:#2563EB}
button.red{background:#DC2626}
iframe{width:100%;height:280px;border:1px solid #ddd;border-radius:10px;background:#fff}
.miniApp{background:#F8FAFC;margin:10px 0;padding:14px;border-radius:12px;text-align:center;border:1px solid #E6E9EF}
.iconGrid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:8px 0}
.iconBtn{font-size:26px;padding:10px 0;background:#F1F5F9;border:2px solid #E2E8F0;border-radius:12px;cursor:pointer}
.iconBtn.sel{background:#C9A227;border-color:#0F2A44;transform:scale(1.1)}
.bigIcon{font-size:50px;text-align:center}
.colorRow{display:flex;gap:8px;margin:8px 0}
.colorBtn{width:40px;height:40px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px #ddd;cursor:pointer}
.colorBtn.sel{border:3px solid #000}
.linkBox{background:#EFF6FF;border:1px solid #BFDBFE;padding:14px;border-radius:12px}
.apkBox{background:#FEF3C7;border:1px solid #F59E0B;padding:14px;border-radius:12px}
.step{background:#fff;padding:10px;border-radius:10px;margin:6px 0;font-size:13px;line-height:1.6;border-left:4px solid #047857}
#apkBuilder{display:none}
#apkFrame{height:500px}
</style>
</head>
<body>
<div class="header"><h1>MY APP MAKER</h1><p>Apni App Khud Banao - By Noman Aziz - Jhang</p></div>

<div class="box">
<h3>🏭 APK Builder - Meri Website Ke Andar Hi!</h3>
<div class="apkBox">
<p style="font-size:13px;line-height:1.6"><b>Ab bahar kahin nahi jana! Sab yahin hoga.</b></p>
<div class="step"><b>Step 1:</b> App banao ya Link daalo.</div>
<div class="step"><b>Step 2:</b> <b>APK Banao - Yahi Se</b> dabao.</div>
<div class="step"><b>Step 3:</b> Neeche hi Builder khul jayega. Wahi se <b>Package For Stores &gt; Android &gt; Download APK</b> karo.</div>
<button class="red" onclick="openInnerBuilder()">🏭 APK Banao - Yahi Se - Meri Website Me Hi</button>
<button class="blue" onclick="installAsApp()">📱 Is App Ko Mobile Me Install Karo - Play Store Jesi</button>
<div id="apkBuilder">
<h4>👇 APK Builder - Yahi Khul Gaya Hai, Bahar Nahi Gaye:</h4>
<iframe id="apkFrame" src=""></iframe>
<button onclick="closeInnerBuilder()" style="background:#fff;color:#B91C1C;border:1px solid #B91C1C">Builder Band Karo</button>
</div>
<p id="apkStatus" style="font-size:12px;color:#047857;font-weight:700"></p>
</div>
</div>

<div class="box">
<h3>🔗 Link Se APK Banao</h3>
<div class="linkBox">
<input id="webLink" placeholder="Website ka Link - Misal: https://google.com">
<input id="webName" placeholder="App Ka Naam - Misal: Meri Website App">
<button class="blue" onclick="makeFromLink()">🔗 Link Se App Banao</button>
<button class="green" onclick="downloadLinkApp()">📥 Link Wali App Download Karo</button>
<button class="purple" onclick="apkFromLink()">📲 Link Wali App Ki APK Banao - Yahi Se</button>
</div>
</div>

<div class="box">
<h3>1 - Nayi App Banao</h3>
<input id="appName" placeholder="App Ka Naam - Misal: My Shop">
<h4 style="margin:10px 0 0">🎨 Icon Gallery Se Chuno:</h4>
<div class="iconGrid" id="iconGrid"></div>
<p style="font-size:12px;color:#666">Chuna hua Icon: <span id="selIcon" style="font-size:24px">🛒</span></p>
<h4 style="margin:10px 0 0">🎨 Icon Ka Rang Chuno:</h4>
<div class="colorRow" id="colorRow"></div>
<select id="template" onchange="loadTemplate()">
<option value="">Template Chuno...</option>
<option value="shop">Dukaan / Shop App</option>
<option value="school">School / Academy App</option>
<option value="personal">Personal App</option>
<option value="blank">Khali - Khud Likho</option>
</select>
<textarea id="appCode" placeholder="Yahan App ka Code likho..."></textarea>
<button onclick="previewApp()">Preview Dekho</button>
<button class="green" onclick="saveApp()">App Save Karo</button>
</div>
<div class="box"><h3>2 - Preview</h3><div class="bigIcon" id="previewIcon">🛒</div><iframe id="previewFrame"></iframe></div>
<div class="box">
<h3>3 - Download + APK Banao</h3>
<button class="green" onclick="downloadHTML()">📥 1 - HTML Download Karo</button>
<button class="purple" onclick="makeAPK()">📲 2 - APK Banao - Yahi Se</button>
<button class="orange" onclick="copyCode()">📋 3 - Code Copy Karo</button>
</div>
<div class="box"><h3>4 - Meri Banayi Hui Apps</h3><div id="myApps"></div></div>
<script>
let myApps = JSON.parse(localStorage.getItem('my_maker_apps')||'[]');
let selIcon='🛒'; let selColor='#0F2A44';
let icons=['🛒','🏫','👤','📱','💼','🍔','🍕','👗','💇','🏋️','🚗','🏠','💊','📚','🎮','🎵','📸','💰','🕌','⚽','🎓','🏥'];
let colors=['#0F2A44','#047857','#EA580C','#7C3AED','#B91C1C','#C9A227','#DB2777','#0891B2'];
function buildGallery(){
 let h=''; icons.forEach(ic=>{ h+='<button type="button" class="iconBtn'+(ic===selIcon?' sel':'')+'" onclick="pickIcon(\\''+ic+'\\',this)">'+ic+'</button>'; });
 document.getElementById('iconGrid').innerHTML=h;
 let c=''; colors.forEach(cl=>{ c+='<div class="colorBtn'+(cl===selColor?' sel':'')+'" style="background:'+cl+'" onclick="pickColor(\\''+cl+'\\',this)"></div>'; });
 document.getElementById('colorRow').innerHTML=c;
}
function pickIcon(ic,el){ selIcon=ic; document.getElementById('selIcon').innerText=ic; document.getElementById('previewIcon').innerText=ic; document.querySelectorAll('.iconBtn').forEach(b=>b.classList.remove('sel')); el.classList.add('sel'); }
function pickColor(cl,el){ selColor=cl; document.querySelectorAll('.colorBtn').forEach(b=>b.classList.remove('sel')); el.classList.add('sel'); }
function getCurrentCode(){
 let n=document.getElementById('appName').value || 'Meri App';
 let c=document.getElementById('appCode').value;
 return {name:n,code:c};
}
function downloadCurrent(){
 let d=getCurrentCode();
 if(!d.code){ alert('Pehle App banao! Upar Template chuno ya Link daalo.'); return null; }
 let blob=new Blob([d.code],{type:'text/html'});
 let a=document.createElement('a'); a.href=URL.createObjectURL(blob);
 a.download=d.name.replace(/\\s+/g,'-').toLowerCase()+'.html';
 document.body.appendChild(a); a.click(); document.body.removeChild(a);
 return d;
}
function openInnerBuilder(){
 let d=downloadCurrent(); if(!d) return;
 document.getElementById('apkBuilder').style.display='block';
 document.getElementById('apkFrame').src='https://www.pwabuilder.com/';
 document.getElementById('apkStatus').innerText='✅ '+d.name+' ki file tayyar hai! Ab neeche wale Builder me apni website ka link daalo: https://noman-server-nu.vercel.app';
 document.getElementById('apkBuilder').scrollIntoView({behavior:'smooth'});
 alert(d.name+' tayyar hai! Ab neeche hi Builder khul gaya hai.');
}
function closeInnerBuilder(){ document.getElementById('apkBuilder').style.display='none'; document.getElementById('apkFrame').src=''; }
function installAsApp(){
 alert('Mobile me Install karne ke liye: Browser ke 3 dot (⋮) dabao > Add to Home Screen / Install App dabao. Tumhari App Home Screen par aa jayegi, bilkul Play Store wali App jesi!');
}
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
 myApps.push({name:name,code:code,icon:selIcon,color:selColor,link:link});
 localStorage.setItem('my_maker_apps',JSON.stringify(myApps));
 showApps();
 alert(name+' Ban Gayi!');
}
function downloadLinkApp(){
 let link=document.getElementById('webLink').value.trim();
 let name=document.getElementById('webName').value.trim() || 'Meri Website App';
 if(!link){ alert('Pehle Link daalo!'); return; }
 if(!link.startsWith('http')){ link='https://'+link; }
 let code=makeLinkCode(link,name);
 document.getElementById('appCode').value=code;
 document.getElementById('appName').value=name;
 downloadCurrent();
}
function apkFromLink(){
 let link=document.getElementById('webLink').value.trim();
 let name=document.getElementById('webName').value.trim() || 'Meri Website App';
 if(!link){ alert('Pehle Link daalo!'); return; }
 if(!link.startsWith('http')){ link='https://'+link; }
 let code=makeLinkCode(link,name);
 document.getElementById('appCode').value=code;
 document.getElementById('appName').value=name;
 openInnerBuilder();
}
function loadTemplate(){
 let t=document.getElementById('template').value;
 let code='';
 if(t==='shop'){ selIcon='🛒'; selColor='#0F2A44'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>My Shop</h1><p>Welcome to My Shop<br>Phone: 03476001005</p><button style="width:100%;padding:12px;background:#0F2A44;color:#fff;border:0;border-radius:10px">Order Karo</button></body></html>'; }
 if(t==='school'){ selIcon='🏫'; selColor='#047857'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>STEM Academy</h1><p>Learn - Grow - Succeed<br>Phone: 03476001005</p><input placeholder="Bache ka Naam" style="width:100%;padding:12px"><button style="width:100%;padding:12px;background:#047857;color:#fff;border:0;border-radius:10px;margin-top:8px">Admission Lo</button></body></html>'; }
 if(t==='personal'){ selIcon='👤'; selColor='#7C3AED'; code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>Meri App</h1><p>Ye meri pehli app hai jo maine khud banayi hai!</p></body></html>'; }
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
 if(!c){ alert('Pehle Code likho ya Template chuno!'); return; }
 myApps.push({name:n,code:c,icon:selIcon,color:selColor});
 localStorage.setItem('my_maker_apps',JSON.stringify(myApps));
 alert(n+' Save Ho Gayi!');
 showApps();
}
function downloadHTML(){ downloadCurrent(); }
function makeAPK(){ openInnerBuilder(); }
function copyCode(){
 let c=document.getElementById('appCode').value;
 navigator.clipboard.writeText(c).then(()=>{ alert('Code Copy Ho Gaya!'); });
}
function showApps(){
 let h='';
 if(myApps.length===0){ h='<p style="color:#888;font-size:13px">Abhi koi app nahi banayi.</p>'; }
 else{
  myApps.forEach((a,i)=>{
   h+='<div class="miniApp"><div style="font-size:40px">'+(a.icon||'📱')+'</div><h3>'+a.name+'</h3>'+(a.link?'<p style="font-size:11px;color:#666">'+a.link+'</p>':'')+'<button onclick="openMyApp('+i+')">App Kholo</button><button class="green" onclick="downloadSaved('+i+')">📥 Download Karo</button><button class="purple" onclick="apkSaved('+i+')">📲 Is Ki APK Banao - Yahi Se</button><button style="background:#fff;color:#B91C1C;border:1px solid #B91C1C" onclick="deleteApp('+i+')">Delete Karo</button></div>';
  });
 }
 document.getElementById('myApps').innerHTML=h;
}
function openMyApp(i){ let w=window.open('','_blank'); w.document.write(myApps[i].code); }
function downloadSaved(i){
 let a=myApps[i]; let blob=new Blob([a.code],{type:'text/html'});
 let link=document.createElement('a'); link.href=URL.createObjectURL(blob);
 link.download=a.name.replace(/\\s+/g,'-').toLowerCase()+'.html';
 document.body.appendChild(link); link.click(); document.body.removeChild(link);
 alert(a.name+' Download Ho Gayi!');
}
function apkSaved(i){
 let a=myApps[i]; document.getElementById('appName').value=a.name; document.getElementById('appCode').value=a.code;
 openInnerBuilder();
}
function deleteApp(i){ if(confirm('Delete karna hai?')){ myApps.splice(i,1); localStorage.setItem('my_maker_apps',JSON.stringify(myApps)); showApps(); } }
buildGallery(); showApps();
</script>
</body>
</html>`);
});

module.exports = app;
