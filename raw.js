// Photos RAW : l'appli prend le plus grand JPEG enregistré par l'appareil dans le fichier. Rien ne quitte l'ordinateur à cette étape
const EXT_RAW="nef,nrw,cr2,cr3,crw,arw,srf,sr2,dng,raf,rw2,orf,pef,srw,raw,rwl,3fr,erf,kdc,mrw,x3f,iiq,mos,dcr".split(",");
const estRaw=f=>EXT_RAW.includes((f.name||"").split(".").pop().toLowerCase());
// Lit l'en-tête d'un JPEG placé à la position o : dimensions, et rotation propre s'il en a une
function enteteJpeg(b,o){
  let p=o+2,exif=false;const n=b.length;
  for(let k=0;k<60&&p+9<n;k++){
    if(b[p]!==0xFF)return null;while(b[p+1]===0xFF)p++;const m=b[p+1],l=b[p+2]<<8|b[p+3];if(l<2||m===0xD9||m===0xDA)return null;
    if(m===0xE1&&b[p+4]===0x45&&b[p+5]===0x78&&orientationTiff(b,p+10)>1)exif=true;
    if(m>=0xC0&&m<=0xCF&&![0xC4,0xC8,0xCC].includes(m)){if(m>0xC2||b[p+4]!==8||b[p+9]!==3)return null;return{h:b[p+5]<<8|b[p+6],l:b[p+7]<<8|b[p+8],exif}} // JPEG affichable seulement, pas les données brutes
    p+=2+l;
  }
  return null;
}
function orientationTiff(b,t){
  const le=b[t]===0x49,u2=o=>le?b[t+o]|b[t+o+1]<<8:b[t+o]<<8|b[t+o+1],u4=o=>le?(u2(o)|u2(o+2)<<16)>>>0:(u2(o)<<16|u2(o+2))>>>0;
  if(!(b[t]===b[t+1]&&(b[t]===0x49||b[t]===0x4D)))return 1;const i=u4(4);if(t+i+2>b.length)return 1;
  for(let k=0,n=Math.min(u2(i),200);k<n;k++)if(u2(i+2+k*12)===0x0112){const v=u2(i+10+k*12);return v>=1&&v<=8?v:1}
  return 1;
}
async function lireRaw(f){
  const b=new Uint8Array(await f.arrayBuffer()),l=[];
  for(let p=b.indexOf(0xFF);p>=0&&p<b.length-12;p=b.indexOf(0xFF,p+1))if(b[p+1]===0xD8&&b[p+2]===0xFF){const e=enteteJpeg(b,p);if(e&&e.l>=300&&e.h>=200)l.push({p,...e})}
  l.sort((a,c)=>c.l*c.h-a.l*a.h);
  let t=0;if(b[4]===0x66&&b[5]===0x74){t=-1;for(let p=0;p<Math.min(b.length,2e6);p++)if(b[p]===0x43&&b[p+1]===0x4D&&b[p+2]===0x54&&b[p+3]===0x31){t=p+4;break}} // CR3
  const or=t<0?1:orientationTiff(b,t),tx=new TextDecoder("latin1").decode(b.subarray(0,1500000)),d=/((?:19|20)\d\d):(0[1-9]|1[0-2]):(0[1-9]|[12]\d|3[01]) \d\d:\d\d:\d\d/.exec(tx);
  for(const e of l.slice(0,6)){try{const im=await ouvrirImage(new Blob([b.subarray(e.p)],{type:"image/jpeg"}));return{im,rot:e.exif?0:{3:2,6:1,8:3}[or]||0,date:d?`${d[1]}-${d[2]}-${d[3]}`:"",petit:Math.max(e.l,e.h)<1000}}catch{}}
  throw new Error("raw");
}
// Tout format : l'image est ouverte ici puis toujours enregistrée en JPG. HEIC et TIFF : convertisseur chargé seulement si besoin
const scripts={},charger=u=>scripts[u]||=new Promise((a,b)=>{const s=document.createElement("script");s.src=u;s.onload=a;s.onerror=()=>{delete scripts[u];b(new Error("reseau"))};document.head.append(s)});
const dateTexte=b=>{const d=/((?:19|20)\d\d):(0[1-9]|1[0-2]):(0[1-9]|[12]\d|3[01]) \d\d:\d\d:\d\d/.exec(new TextDecoder("latin1").decode(b.subarray(0,1500000)));return d?`${d[1]}-${d[2]}-${d[3]}`:""};
async function ouvrirPhoto(f){
  if(estRaw(f))return{...await lireRaw(f),type:"RAW"};
  try{return{im:await ouvrirImage(f),rot:0,date:await lireDebut(f)}}catch{}
  const b=new Uint8Array(await f.arrayBuffer());
  if(b[4]===0x66&&b[5]===0x74&&b[6]===0x79&&b[7]===0x70){
    await charger("formats/heic-to.js?v=1");
    return{im:await ouvrirImage(await HeicTo({blob:new Blob([b],{type:"image/heic"}),type:"image/jpeg",quality:.95})),rot:0,date:dateTexte(b),type:"HEIC"};
  }
  if((b[0]===0x49&&b[1]===0x49&&b[2]===42)||(b[0]===0x4D&&b[1]===0x4D&&b[3]===42)){
    await charger("formats/pako_inflate.min.js?v=1");await charger("formats/UTIF.js?v=1");
    const l=UTIF.decode(b.buffer),t=e=>(e.t256?.[0]||0)*(e.t257?.[0]||0),i=l.sort((x,y)=>t(y)-t(x))[0];UTIF.decodeImage(b.buffer,i);
    const c=document.createElement("canvas");c.width=i.width;c.height=i.height;c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(UTIF.toRGBA8(i)),i.width,i.height),0,0);
    return{im:c,rot:{3:2,6:1,8:3}[orientationTiff(b,0)]||0,date:dateTexte(b),type:"TIFF"};
  }
  throw new Error("format");
}
