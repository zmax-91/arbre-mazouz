// Calcul des positions de l'arbre (aucune donnée ici). Chaque personne n'a qu'une fiche principale ;
// si elle apparaît une 2e fois (mariage entre cousins...), c'est un simple renvoi.
const W=124,H=132,GC=34,GS=16,GF=36;
function disposer({FA,DE,sexe,exUnion,haut=()=>H,cache=()=>false},racine,hautO,basO,autres){
  const pose=new Map(),vus=new Set(),cartes=[],unions=[];
  const bloc=()=>({c:[],L:{},R:{}});
  const met=(b,c,x)=>{c.x=x;b.c.push(c);b.L[c.g]=Math.min(b.L[c.g]??1e9,x);b.R[c.g]=Math.max(b.R[c.g]??-1e9,x+W)};
  const colle=(a,b,cote,gap)=>{
    let dx=null;
    for(const g in b.L)if(a.R[g]!==undefined){const d=cote==="R"?a.R[g]+gap-b.L[g]:a.L[g]-gap-b.R[g];dx=dx===null?d:cote==="R"?Math.max(dx,d):Math.min(dx,d)}
    dx??=0;
    for(const c of b.c){c.x+=dx;a.c.push(c)}
    for(const g in b.L){a.L[g]=Math.min(a.L[g]??1e9,b.L[g]+dx);a.R[g]=Math.max(a.R[g]??-1e9,b.R[g]+dx)}
  };
  const carte=(id,g)=>{const c={id,g,x:0,dup:pose.has(id)};if(!c.dup)pose.set(id,c);cartes.push(c);return c};
  // Anciennes unions d'abord, union actuelle ensuite
  const famsDe=id=>[...(DE.get(id)?.P||[])].sort((a,b)=>exUnion(b)-exUnion(a));
  const conjoints=(row,c,cote,fams,us)=>{
    for(const f of fams){
      if(vus.has(f))continue;vus.add(f);
      const u={f,a:c,b:null,enfants:[],g:c.g};us.push(u);unions.push(u);
      const o=FA.get(f).P.find(x=>x!==c.id);
      if(o&&cache(o)){u.masque=o;u.cote=cote}
      else if(o){u.b=carte(o,c.g);cote==="R"?row.push(u.b):row.unshift(u.b);
        if(!u.b.dup&&autres.has(o))conjoints(row,u.b,cote,famsDe(o),us)}
    }
  };
  const chute=u=>!u.b?u.a.x+W/2:Math.abs(u.a.x-u.b.x)<=W+GC+1?(u.a.x+u.b.x+W)/2:u.b.x+W/2;
  const enfants=(u,poser)=>{for(const e of FA.get(u.f).E){
    const d=pose.get(e);if(d&&d.g===u.g+1){if(!u.enfants.includes(d))u.enfants.push(d);continue}
    const b=desc(e,u.g+1);u.enfants.push(b.ancre);poser(b)}};
  const moy=l=>(Math.min(...l)+Math.max(...l))/2;
  function desc(id,g){
    const c=carte(id,g);let b=bloc();b.ancre=c;
    if(c.dup){met(b,c,0);return b}
    const row=[c],us=[],fs=famsDe(id),n=fs.filter(f=>FA.get(f).P.length>1).length;
    fs.forEach((f,i)=>conjoints(row,c,n<2?(sexe(id)==="F"?"L":"R"):i===0?"L":"R",[f],us));
    row.forEach((k,i)=>k.x=i*(W+GC));
    const k=bloc(),dr=[],an=[];
    for(const u of us.filter(u=>basO.has(u.f)).sort((p,q)=>chute(p)-chute(q))){
      let premier=true;const av=k.c.length;
      enfants(u,e=>{k.c.length?colle(k,e,"R",premier&&av?GF:GS):colle(k,e,"R",0);premier=false;an.push(e.ancre)});
      if(k.c.length>av)dr.push(chute(u));
    }
    const dx=an.length?moy(an.map(a=>a.x+W/2))-moy(dr):0;
    k.ancre=c;b=k;row.forEach(r=>met(b,r,r.x+dx));
    return b;
  }
  function monte(B,c,cote){
    for(const f of DE.get(c.id)?.E||[]){
      if(!hautO.has(f)||vus.has(f))continue;vus.add(f);
      const F=FA.get(f),u={f,a:null,b:null,enfants:[c],g:c.g-1,haut:true},i=F.E.indexOf(c.id),g=c.g;unions.push(u);
      const pose1=(e,s)=>{const d=pose.get(e);if(d&&d.g===g){u.enfants.push(d);return}const b=desc(e,g);u.enfants.push(b.ancre);colle(B,b,s,GS)};
      const gauche=cote==="R"?[]:cote==="L"?F.E.filter(e=>e!==c.id):F.E.slice(0,i),droite=cote==="L"?[]:cote==="R"?F.E.filter(e=>e!==c.id):F.E.slice(i+1);
      gauche.reverse().forEach(e=>pose1(e,"L"));droite.forEach(e=>pose1(e,"R"));
      const PT=[...F.P].sort((a,b)=>(sexe(a)==="F")-(sexe(b)==="F")),gardes=PT.filter(x=>!cache(x)),P=gardes.length?gardes:PT;
      if(!P.length)continue;
      if(P.length<PT.length){u.masque=PT.find(x=>!P.includes(x));u.cote=PT.indexOf(u.masque)?"R":"L"}
      const pa=carte(P[0],g-1),ma=P[1]?carte(P[1],g-1):null,row=ma?[pa,ma]:[pa],us=[];
      u.a=pa;u.b=ma;
      if(!pa.dup)conjoints(row,pa,"L",famsDe(P[0]),us);
      const nL=us.length;
      if(ma&&!ma.dup)conjoints(row,ma,"R",famsDe(P[1]),us);
      us.forEach((v,j)=>{if(basO.has(v.f))enfants(v,b=>colle(B,b,j<nL?"L":"R",GF))});
      row.forEach((r,j)=>r.x=j*(W+GC));
      const larg=row.length*W+(row.length-1)*GC;
      let x0=moy(u.enfants.map(e=>e.x+W/2))-chute(u);
      const L=B.L[g-1],R=B.R[g-1];
      if(L!==undefined&&x0<R+GF&&x0+larg>L-GF){
        const s=cote!=="auto"?cote:x0+larg/2<(L+R)/2?"L":"R";x0=s==="L"?L-GF-larg:R+GF}
      row.forEach(r=>met(B,r,r.x+x0));
      if(!pa.dup)monte(B,pa,"L");
      if(ma&&!ma.dup)monte(B,ma,"R");
    }
  }
  const B=desc(racine,0);monte(B,B.ancre,"auto");
  for(let i=0;i<cartes.length;i++){const c=cartes[i];if(!c.dup)monte(B,c,c.x<B.ancre.x?"L":"R")}
  // Hauteurs : les traits horizontaux qui se chevauchent sont mis sur des niveaux différents
  const gens=cartes.map(c=>c.g),g0=Math.min(...gens),g1=Math.max(...gens),Y={},HG={};let y=0;
  for(const c of cartes)HG[c.g]=Math.max(HG[c.g]||H,haut(c.id));
  for(const u of unions)if(u.a)u.x=chute(u);
  for(let g=g0;g<=g1;g++){
    Y[g]=y;const fins=[];
    const l=unions.filter(u=>u.a&&u.g===g&&u.enfants.length).map(u=>{const xs=[u.x,...u.enfants.map(e=>e.x+W/2)];return{u,d:Math.min(...xs),f:Math.max(...xs)}}).sort((a,b)=>a.d-b.d);
    for(const t of l){let n=fins.findIndex(f=>f<t.d-12);if(n<0)n=fins.length;fins[n]=t.f;t.u.d=t.d;t.u.fin=t.f;t.u.yb=y+HG[g]+48+n*16}
    y+=HG[g]+(l.length?48+fins.length*16+38:76);
  }
  for(const c of cartes){c.y=Y[c.g];c.h=HG[c.g]}
  return{cartes,unions:unions.filter(u=>u.a),pose,vus};
}
// Vue « frères et sœurs seulement » : une seule ligne
function disposerFratrie(x,ids,haut){
  const l=ids.length?ids:[x],h=Math.max(H,...l.map(haut)),cartes=l.map((id,i)=>({id,g:0,x:i*(W+GS+8),y:0,h,dup:false}));
  const xs=cartes.map(c=>c.x+W/2);
  return{cartes,unions:[],pose:new Map(cartes.map(c=>[c.id,c])),vus:new Set(),barre:l.length>1?{d:xs[0],f:xs[xs.length-1],y:-34,xs}:null};
}
if(typeof module!=="undefined")module.exports={disposer,W,H};
