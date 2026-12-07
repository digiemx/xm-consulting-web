// Igual que key.cjs pero con todos los cuadros del video y empaca directo a assets/seq/<name>-<d|m>.txt (base64 de [n][tamaños][webp...])
const sharp=require('sharp'),fs=require('fs'),path=require('path');
const [,,src,name,dW,dH,mW,mH]=process.argv; const S='D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/seq/';
(async()=>{
 const files=fs.readdirSync(src).filter(f=>f.endsWith('.png')).sort();
 const keyed=[];let bb={x0:1e9,y0:1e9,x1:0,y1:0};
 for(const f of files){
  const {data,info}=await sharp(path.join(src,f)).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const W=info.width,H=info.height,o=Buffer.alloc(W*H*4);
  for(let p=0,q=0;p<data.length;p+=3,q+=4){
   let r=data[p],g=data[p+1],b=data[p+2];const d=Math.min(r,b)-g;
   let a=d<=40?1:d>=170?0:1-(d-40)/130;
   if(d>0){r=Math.max(0,r-d);b=Math.max(0,b-d);}
   o[q]=r;o[q+1]=g;o[q+2]=b;o[q+3]=Math.round(a*255);
   if(a>0.5){const x=(q/4)%W,y=(q/4/W)|0;if(x<bb.x0)bb.x0=x;if(x>bb.x1)bb.x1=x;if(y<bb.y0)bb.y0=y;if(y>bb.y1)bb.y1=y;}
  }
  keyed.push({o,W,H});
 }
 const pad=12;const left=Math.max(0,bb.x0-pad),top=Math.max(0,bb.y0-pad),w=Math.min(keyed[0].W,bb.x1+pad)-left,h=Math.min(keyed[0].H,bb.y1+pad)-top;
 for(const [sw,sh,dir] of [[+dW,+dH,'d'],[+mW,+mH,'m']]){
  const bufs=[];
  for(const k of keyed) bufs.push(await sharp(k.o,{raw:{width:k.W,height:k.H,channels:4}}).extract({left,top,width:w,height:h}).resize({width:sw,height:sh,fit:'fill'}).webp({quality:60,alphaQuality:80,effort:6}).toBuffer());
  const head=Buffer.alloc(4+4*bufs.length);head.writeUInt32LE(bufs.length,0);bufs.forEach((b,i)=>head.writeUInt32LE(b.length,4+4*i));
  const all=Buffer.concat([head,...bufs]);
  fs.writeFileSync(S+name+'-'+dir+'.txt',all.toString('base64'));
  console.log(name,dir,bufs.length,(all.length/1024|0)+'KB');
 }
 console.log('crop',w,h,(h/w).toFixed(3));
})();
