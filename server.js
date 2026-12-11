const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/', (req, res) => {
res.send(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My App Maker - By Noman</title>
<style>
*{box-sizing:border-box;font-family:Arial}
body{margin:0;background:#F2F4F7}
.header{background:#0F2A44;color:#fff;padding:22px;text-align:center;border-bottom:4px solid #C9A227}
.header h1{margin:0;font-size:24px}
.header p{color:#C9A227;font-size:13px}
.box{background:#fff;margin:12px;padding:16px;border-radius:14px}
input,select,textarea{width:100%;padding:12px;margin:6px 0;border:1px solid #ddd;border-radius:10px;font-size:14px}
textarea{height:160px;font-family:monospace}
button{background:#0F2A44;color:#fff;border:0;padding:13px;border-radius:10px;width:100%;font-weight:700;margin-top:6px}
button.green{background:#047857}
button.gold{background:#C9A227;color:#111}
button.orange{background:#EA580C}
iframe{width:100%;height:280px;border:1px solid #ddd;border-radius:10px;background:#fff}
.miniApp{background:#F8FAFC;margin:10px 0;padding:14px;border-radius:12px;text-align:center;border:1px solid #E6E9EF}
</style>
</head>
<body>
<div class="header"><h1>MY APP MAKER</h1><p>Apni App Khud Banao - By Noman Aziz - Jhang</p></div>
<div class="box">
<h3>1 - Nayi App Banao</h3>
<input id="appName" placeholder="App Ka Naam - Misal: My Shop">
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
<div class="box">
<h3>2 - Preview</h3>
<iframe id="previewFrame"></iframe>
</div>
<div class="box">
<h3>3 - Download Karo</h3>
<button class="green" onclick="downloadHTML()">📥 HTML Download Karo</button>
<button class="orange" onclick="copyCode()">📋 Code Copy Karo</button>
<p style="font-size:12px;color:#666">HTML download kar ke AppsGeyser par daal do, us ki APK ban jayegi.</p>
</div>
<div class="box">
<h3>4 - Meri Banayi Hui Apps</h3>
<div id="myApps"></div>
</div>
<script>
let myApps = JSON.parse(localStorage.getItem('my_maker_apps')||'[]');
function loadTemplate(){
 let t=document.getElementById('template').value;
 let code='';
 if(t==='shop'){ code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>My Shop</h1><p>Welcome to My Shop<br>Phone: 03476001005</p><button style="width:100%;padding:12px;background:#0F2A44;color:#fff;border:0;border-radius:10px">Order Karo</button></body></html>'; }
 if(t==='school'){ code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>STEM Academy</h1><p>Learn - Grow - Succeed<br>Phone: 03476001005</p><input placeholder="Bache ka Naam" style="width:100%;padding:12px"><button style="width:100%;padding:12px;background:#047857;color:#fff;border:0;border-radius:10px;margin-top:8px">Admission Lo</button></body></html>'; }
 if(t==='personal'){ code='<!DOCTYPE html><html><body style="font-family:Arial;text-align:center;padding:20px"><h1>Meri App</h1><p>Ye meri pehli app hai jo maine khud banayi hai!</p></body></html>'; }
 if(t==='blank'){ code=''; }
 document.getElementById('appCode').value=code;
 previewApp();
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
 myApps.push({name:n,code:c});
 localStorage.setItem('my_maker_apps',JSON.stringify(myApps));
 alert(n+' Save Ho Gayi!');
 showApps();
}
function downloadHTML(){
 let n=document.getElementById('appName').value || 'Meri App';
 let c=document.getElementById('appCode').value;
 if(!c){ alert('Pehle App banao!'); return; }
 let blob=new Blob([c],{type:'text/html'});
 let a=document.createElement('a');
 a.href=URL.createObjectURL(blob);
 a.download=n.replace(/\\s+/g,'-').toLowerCase()+'.html';
 document.body.appendChild(a); a.click(); document.body.removeChild(a);
 alert(n+' Download Ho Gayi!');
}
function copyCode(){
 let c=document.getElementById('appCode').value;
 navigator.clipboard.writeText(c).then(()=>{ alert('Code Copy Ho Gaya!'); });
}
function showApps(){
 let h='';
 if(myApps.length===0){ h='<p style="color:#888;font-size:13px">Abhi koi app nahi banayi.</p>'; }
 else{
  myApps.forEach((a,i)=>{
   h+='<div class="miniApp"><h3>'+a.name+'</h3><button onclick="openMyApp('+i+')">App Kholo</button><button class="green" onclick="downloadSaved('+i+')">📥 Download Karo</button></div>';
  });
 }
 document.getElementById('myApps').innerHTML=h;
}
function openMyApp(i){
 let w=window.open('','_blank');
 w.document.write(myApps[i].code);
}
function downloadSaved(i){
 let a=myApps[i];
 let blob=new Blob([a.code],{type:'text/html'});
 let link=document.createElement('a');
 link.href=URL.createObjectURL(blob);
 link.download=a.name.replace(/\\s+/g,'-').toLowerCase()+'.html';
 document.body.appendChild(link); link.click(); document.body.removeChild(link);
 alert(a.name+' Download Ho Gayi!');
}
showApps();
</script>
</body>
</html>`);
});

module.exports = app;
