const {chromium}=require('/usr/local/lib/node_modules/docgen-utils/node_modules/playwright-core');
const EXE='/opt/docgen-browsers/chromium_headless_shell-1208/chrome-headless-shell-linux64/chrome-headless-shell';
const fs=require('fs');const s=fs.readFileSync(__dirname+'/../src/bike_side.svg','utf8'),r=fs.readFileSync(__dirname+'/../src/bike_rear.svg','utf8');
(async()=>{const b=await chromium.launch({executablePath:EXE});const p=await b.newPage({viewport:{width:1300,height:520}});
await p.setContent(`<body style="margin:0;background:linear-gradient(#2a1d12,#0a0908);display:flex;gap:30px;align-items:end;padding:20px"><div style="width:900px;--lamp:1">${s}</div><div style="width:300px">${r}</div><style>svg{width:100%;height:auto;overflow:visible}</style></body>`);
await p.screenshot({path:__dirname+'/../shots/bikes.png'});await b.close()})();
