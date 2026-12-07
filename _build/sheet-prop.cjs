const s=require('./node_modules/sharp');const D=__dirname+'/fotos_cc0/v12p/';
const rows=[['Nosotros · encabezado (junto a "Expertos en regulación financiera")',[['8853399','Propuesta'],['8853396','Alternativa']],1.29],
['Contacto · encabezado (junto a "Hablemos. Nuestro equipo está listo.")',[['8853389','Propuesta'],['8853400','Alternativa']],1.29],
['Inicio · sección "Supervisamos desde adentro. Hoy te defendemos."',[['8853390','Propuesta'],['8853405','Alternativa']],1.5]];
(async()=>{const W=1600,cw=760,ch=500,pad=30;const comp=[];let y=0;
for(const [t,ph,ar] of rows){comp.push({input:Buffer.from(`<svg width="${W}" height="60"><text x="${pad}" y="42" font-size="30" font-family="Arial" font-weight="bold" fill="#06171B">${t}</text></svg>`),left:0,top:y});y+=60;
 for(let i=0;i<2;i++){const [id,l]=ph[i];const h=Math.round(cw/ar);const im=await s(D+id+'.jpg').resize({width:cw,height:h,fit:'cover',position:'attention'}).toBuffer();comp.push({input:im,left:pad+i*(cw+20),top:y});
  comp.push({input:Buffer.from(`<svg width="${cw}" height="40"><rect width="${cw}" height="40" fill="${i?'#E8EEEF':'#00B3A5'}"/><text x="14" y="27" font-size="20" font-family="Arial" fill="#06171B">${l} · Pexels ${id}</text></svg>`),left:pad+i*(cw+20),top:y+h});}
 y+=Math.round(cw/ar)+70;}
await s({create:{width:W,height:y,channels:3,background:'#fff'}}).composite(comp).jpeg({quality:85}).toFile('D:/ㅤ/DIGIE/XM Consulting/Web 2026/Propuesta fotos v12.jpg');console.log(y)})()
