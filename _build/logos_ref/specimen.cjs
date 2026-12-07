const ot=require('opentype.js'),sharp=require('sharp'),fs=require('fs');
const D=__dirname+'/fonts/';const rows=[];let y=60;
for(const f of fs.readdirSync(D)){const font=ot.loadSync(D+f);const p=font.getPath(f.includes('montserrat')?'CONDUSEF':(['marcellus','belleza','tenor'].some(k=>f.includes(k))?'CNBV COMISION NACIONAL':'BANCO DE MÉXICO'),20,y,48);rows.push(`<path d="${p.toPathData(2)}"/><text x="900" y="${y}" font-size="16">${f.split('-latin')[0]}</text>`);y+=70}
fs.writeFileSync(__dirname+'/spec.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="${y}"><rect width="100%" height="100%" fill="#fff"/>${rows.join('')}</svg>`);
sharp(__dirname+'/spec.svg').png().toFile(__dirname+'/spec.png').then(()=>console.log('ok'));
