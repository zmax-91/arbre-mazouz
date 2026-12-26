// Import groupé des photos Ancestry : tout est lu et réduit sur l'ordinateur, seules les vignettes sont envoyées
const cle=s=>plat(String(s).replace(/ \([0-9A-F]{32}\)(?=\.|$)/i,"").replace(/(\.(jpe?g|png|gif|bmp|tiff?))+$/i,"")).replace(/[^\p{L}\p{N}]/gu,"");
function lireGed(t){ // personne -> photo principale {titre, taille, cadre}
  const O={},I={};let cur=null,typ="",n1="",ph=null,cad=null;
  for(const l of t.split(/\r?\n/)){
    const m=/^\ufeff?(\d+) (?:(@[^@]+@) )?(\S+) ?(.*)$/.exec(l);if(!m)continue;const[,n,x,k,v]=m;
    if(n==="0"){typ=k;cur=k==="OBJE"?O[x]={}:k==="INDI"?I[x.replace(/@/g,"")]=[]:null;ph=null;continue}
    if(!cur)continue;
    if(typ==="OBJE"){cur[k]??=v;continue}
    if(n==="1"){n1=k;ph=null;if(k==="OBJE"&&v)cur.push(ph={o:v})}
    else if(n1==="OBJE"&&ph){if(n==="2"){cad=null;if(k==="_PRIM")ph.prim=v==="Y";if(k==="_CROP")cad=ph.cadre={}}else if(cad)cad[k]=+v}
  }
  const R=new Map();
  for(const[x,l]of Object.entries(I)){const p=l.find(e=>e.prim)||l[0],o=p&&O[p.o];if(o)R.set(x,{o:p.o,autres:l.filter(e=>e!==p&&O[e.o]).map(e=>e.o),titre:o.TITL||"",taille:+o._SIZE||0,l:+o._WDTH||0,h:+o._HGHT||0,cadre:p.cadre})}
  R.toutes=Object.entries(O).map(([id,o])=>({id,titre:o.TITL||"",taille:+o._SIZE||0,l:+o._WDTH||0,h:+o._HGHT||0}));
  return R;
}
const dimensions=f=>new Promise(a=>{const u=URL.createObjectURL(f),m=new Image(),fin=v=>{URL.revokeObjectURL(u);a(v)};m.onload=()=>fin([m.naturalWidth,m.naturalHeight]);m.onerror=()=>fin([0,0]);m.src=u});
// Associe par titre, puis taille, puis dimensions. Dans le doute : non trouvée, jamais au hasard
async function associer(R,fichiers,dim=dimensions){
  const G=new Map(),mets=(k,c,v)=>{if(!G.has(k))G.set(k,{o:[],f:[]});G.get(k)[c].push(v)},M=new Map();
  for(const o of R.toutes)mets(cle(o.titre),"o",o);for(const f of fichiers)mets(cle(f.name),"f",f);
  for(const g of G.values()){
    const complet=g.o.length===g.f.length,prendre=(o,f)=>{M.set(o.id,f);g.o.splice(g.o.indexOf(o),1);g.f.splice(g.f.indexOf(f),1)};
    const paires=g.o.flatMap(o=>g.f.map(f=>({o,f,e:Math.abs(o.taille-f.size)}))).filter(p=>p.e<=Math.max(600,p.o.taille*.002)).sort((a,b)=>a.e-b.e);
    // deux photos de même titre et de taille presque égale : on laisse les dimensions décider
    const flou=p=>paires.some(q=>(q.f===p.f&&q.o!==p.o&&q.o.taille!==p.o.taille)||(q.o===p.o&&q.f!==p.f&&q.f.size!==p.f.size));
    const nets=paires.filter(p=>!flou(p));for(const p of nets)if(g.o.includes(p.o)&&g.f.includes(p.f))prendre(p.o,p.f);
    if(g.o.length&&g.f.length&&g.o.length+g.f.length>2){
      const D2=new Map();for(const f of g.f)D2.set(f,await dim(f));
      const pareil=(o,f)=>{const[l,h]=D2.get(f);return o.l>0&&(l===o.l&&h===o.h||l===o.h&&h===o.l)};
      const c=g.o.map(o=>[o,g.f.filter(f=>pareil(o,f))]).filter(([,l])=>l.length===1).filter(([,l],i,t)=>t.filter(e=>e[1][0]===l[0]).length===1);
      for(const[o,[f]]of c)if(g.o.filter(q=>pareil(q,f)).length===1)prendre(o,f);
    }
    if(complet&&g.o.length===1&&g.f.length===1)prendre(g.o[0],g.f[0]);
  }
  const ok=[],non=[];
  for(const[x,r]of R){let f=M.get(r.o);if(!f){const t=fichiers.filter(q=>q.size===r.taille);if(t.length===1)f=t[0]}f?ok.push({x,f,r}):non.push(x)}
  return{ok,non,M};
}
async function vignette(f,r){
  const u=URL.createObjectURL(f);
  try{
    const i=await new Promise((a,b)=>{const m=new Image();m.onload=()=>a(m);m.onerror=b;m.src=u});
    const L=i.naturalWidth,H2=i.naturalHeight,T=280,c=document.createElement("canvas");c.width=c.height=T;
    let s=Math.min(L,H2),x=(L-s)/2,y=H2>L?(H2-s)*.2:0;const k=r.cadre; // cadre choisi sur Ancestry, sinon haut de la photo
    if(k&&k._WDTH>0&&k._HGHT>0&&r.l){const z=L/r.l,w=k._WDTH*z,h=k._HGHT*z,cx=(k._LEFT||0)*z+w/2,cy=(k._TOP||0)*z+h/2;s=Math.min(L,H2,Math.max(w,h));x=Math.max(0,Math.min(L-s,cx-s/2));y=Math.max(0,Math.min(H2-s,cy-s/2))}
    const g=c.getContext("2d");g.imageSmoothingQuality="high";g.fillStyle="#fff";g.fillRect(0,0,T,T);g.drawImage(i,x,y,s,s,0,0,T,T);
    let q=.82,d;do{d=c.toDataURL("image/jpeg",q);q-=.12}while(d.length>88000&&q>.2);return d;
  }finally{URL.revokeObjectURL(u)}
}
function vImport(){
  if(D.role!=="admin"){aller("arbre");return}
  let ged=null,fic=null,plan=null,stop=false;
  page(`<h1>Importer les photos Ancestry</h1><p>Tu peux relancer l'import sans créer de doublon. À faire sur l'ordinateur où se trouvent les photos. Les originaux ne bougent pas : seules de petites copies sont envoyées.</p>
  <div class="bloc"><b>1. Le fichier Ancestry</b><p class="mute">Famille Mazouz.ged (dézippé) ou le .zip d'Ancestry</p><input class="inp" type="file" id="ig" accept=".ged,.zip"></div>
  <div class="bloc" style="margin-top:8px"><b>2. Le dossier des photos</b><p class="mute">Choisis Famille Mazouz_media. Le navigateur demande une confirmation : accepte.</p><input class="inp" type="file" id="id" webkitdirectory multiple></div>
  <p id="ie" role="status"></p><div class="acts"><button class="btn" id="ib" disabled>Importer</button><button class="btn g" id="ia" hidden>Arrêter</button></div><div id="ia2" class="liste" style="margin-top:12px"></div>`);
  const etat=t=>$("#ie")&&($("#ie").textContent=t);
  const prep=async()=>{if(!ged||!fic)return;etat("Association des photos aux personnes…");const g0=ged,f0=fic;
    const{ok,non,M}=await associer(ged,fic);if(vue!=="import"||g0!==ged||f0!==fic)return;
    const conn=ok.filter(e=>P.has(e.x)),nv=conn.filter(e=>!P.get(e.x).f),hd=conn.filter(e=>P.get(e.x).f&&!P.get(e.x).fg),au=[];
    for(const[x,r]of ged)if(P.has(x))for(const o of new Set(r.autres)){const f=M.get(o);if(f)au.push({x,f,r:{o},fond:true})}
    plan=[...nv,...hd.map(e=>({...e,hd:true})),...au];
    const abs=non.filter(x=>P.has(x)&&!P.get(x).f);
    etat(`${nv.length} nouvelles photos principales, ${hd.length} à passer en haute définition, ${au.length} photos secondaires pour les albums${abs.length?`, ${abs.length} personnes sans photo trouvée`:""}.`);
    $("#ib").disabled=!plan.length;$("#ib").textContent=`Envoyer ${plan.length} photos`;
    $("#ia2").innerHTML=abs.length?`<h2>Non trouvées, à ajouter à la main</h2>`+abs.map(x=>carte(x)).join(""):""};
  $("#ig").onchange=async e=>{const f=e.target.files[0];if(!f)return;ged=null;$("#ib").disabled=true;
    try{const t=await texteGed(f);ged=lireGed(t);if(!ged.size)throw 0;etat(`Fichier lu : ${ged.size} personnes avec photo.`)}catch{etat("Fichier non reconnu : choisis Famille Mazouz.ged ou le .zip d'Ancestry.");return}prep()};
  $("#id").onchange=async e=>{fic=[...e.target.files].filter(f=>/\.(jpe?g|png)$/i.test(f.name));if(!fic.length){etat("Aucune photo dans ce dossier.");fic=null;return}etat(`${fic.length} photos dans le dossier.`);await prep()};
  $("#ia").onclick=()=>{stop=true};
  $("#ib").onclick=async()=>{
    $("#ib").disabled=$("#ig").disabled=$("#id").disabled=true;$("#ia").hidden=false;stop=false;let n=0;const rate=[];let arret="",deja=0;
    for(const e of plan){if(stop||vue!=="import")break;etat(`${n} sur ${plan.length}… Garde cette page ouverte.`);
      let d,g,t;try{d=await vignette(e.f,e.r);g=optimiser(source(await ouvrirImage(e.f),0)).d;t=await lireDebut(e.f)}catch{rate.push(e.x);n++;continue}
      let fait=false;for(let k=0;k<3&&!fait;k++)try{if(e.hd){if(!await rpc("arbre_hd",{p_personne:e.x,p_vignette:d,p_grande:g,p_source:e.r.o}))deja++}else await rpc("arbre_action",{p_type:"photo",p_personne:e.x,p_champs:{vignette:d,grande:g,date:t||null,source:e.r.o,fond:!!e.fond}});fait=true}catch(z){if(z.message==="refus"){erreur(z);return}if(z.message==="dejaphoto"){deja++;fait=true;break}if(z.message==="place"){arret=" Espace gratuit presque plein : import arrêté.";stop=true;break}if(z.message!=="reseau")break;await new Promise(r=>setTimeout(r,1500))}
      if(!fait){rate.push(e.x);if(rate.length>5&&rate.length>n/2){arret=" Trop d'erreurs : vérifie internet puis recommence, les photos déjà envoyées sont gardées.";break}}n++}
    try{await recharger();dessin=null}catch{}
    if(vue!=="import")return;
    $("#ia").hidden=true;$("#ig").disabled=$("#id").disabled=false;await prep();if(vue!=="import")return;
    etat(`Terminé : ${Math.max(0,n-rate.length-deja)} photos envoyées${deja?`, ${deja} laissées telles quelles (déjà là ou choisies par toi)`:""}.${rate.length?" "+rate.length+" en erreur.":""}${arret}`);
  };
}
async function texteGed(f){
  if(!/\.zip$/i.test(f.name))return f.text();
  const b=await f.arrayBuffer(),v=new DataView(b);let p=b.byteLength-22;while(p>=0&&v.getUint32(p,true)!==0x06054b50)p--;if(p<0)throw 0;
  let c=v.getUint32(p+16,true);const nb=v.getUint16(p+10,true);
  for(let i=0;i<nb;i++){const meth=v.getUint16(c+10,true),t=v.getUint32(c+20,true),ln=v.getUint16(c+28,true),lx=v.getUint16(c+30,true),lc=v.getUint16(c+32,true),o=v.getUint32(c+42,true),nom=new TextDecoder().decode(new Uint8Array(b,c+46,ln));
    if(/\.ged$/i.test(nom)){const s=o+30+v.getUint16(o+26,true)+v.getUint16(o+28,true),d=new Uint8Array(b,s,t);
      return meth===0?new TextDecoder().decode(d):new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()}
    c+=46+ln+lx+lc}
  throw 0;
}
