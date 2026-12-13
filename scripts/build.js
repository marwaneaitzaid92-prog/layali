// Validates sources and copies src -> www (Capacitor webDir)
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..'),src=path.join(root,'src'),www=path.join(root,'www');
const miss=[];for(const f of['index.html','app.js','i18n.js'])if(!fs.existsSync(path.join(src,f)))miss.push('src/'+f);
for(let n=1;n<=100;n++){const f='src/svg/'+String(n).padStart(3,'0')+'.svg';if(!fs.existsSync(path.join(root,f)))miss.push(f);}
if(miss.length){console.error('Missing files ('+miss.length+'): '+miss.slice(0,10).join(', ')+(miss.length>10?' ...':'')+'\nSVGs are created by "npm run gen"; src/*.html/js must be uploaded.');process.exit(1);}
fs.rmSync(www,{recursive:true,force:true});fs.cpSync(src,www,{recursive:true});console.log('Built web app into www/');
