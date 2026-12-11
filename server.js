const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.send('<h1>NOMAN SERVER Chal Raha Hai!</h1><p>App Maker is Server se APK banayega.</p><p>By Noman Aziz - Jhang</p>');
});
app.post('/create-apk', async (req, res) => {
  try {
    const { appName, appLink, appDesc, appColor, appIcon } = req.body;
    if(!appName || !appLink){
      return res.json({ success: false, message: 'App Name aur Link zaroori hai!' });
    }
    let cleanName = appName.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'myapp';
    let packageName = 'com.noman.' + cleanName;
    let appHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${appName}</title><style>*{box-sizing:border-box;font-family:Arial}body{margin:0}.top{background:${appColor || '#0F2A44'};color:#fff;padding:14px;text-align:center}iframe{width:100%;height:calc(100vh - 90px);border:0}</style></head><body><div class="top"><div style="font-size:32px">${appIcon || '📱'}</div><b>${appName}</b><p>${appDesc || ''}</p></div><iframe src="${appLink}"></iframe></body></html>`;
    let buildFolder = path.join(__dirname, 'builds', cleanName + '_' + Date.now());
    fs.mkdirSync(buildFolder, { recursive: true });
    fs.writeFileSync(path.join(buildFolder, 'index.html'), appHtml);
    res.json({ success: true, message: 'App Tayyar Hai!', appName: appName, packageName: packageName, downloadUrl: '/download/' + path.basename(buildFolder) });
  } catch(err){
    res.json({ success: false, message: 'Server Error: ' + err.message });
  }
});
app.get('/download/:folder', (req, res) => {
  let folder = path.join(__dirname, 'builds', req.params.folder);
  let file = path.join(folder, 'index.html');
  if(fs.existsSync(file)){ res.download(file, 'MyApp.html'); } else { res.send('File nahi mili'); }
});
app.listen(PORT, () => { console.log('NOMAN SERVER Chal Raha Hai - Port ' + PORT); });
