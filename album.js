// Lot 4 : albums de photos, recadrage, anecdotes, export complet
const moisDe=s=>{const[a,m]=String(s||"").split("-");return a?[+a,m?+m:0]:null};
function agePhoto(p,d){const b=moisDe(p.b),q=moisDe(d);if(!b||!q)return"";
  if(b[1]&&q[1]){let m=(q[0]-b[0])*12+q[1]-b[1];const jb=+p.b.split("-")[2],jq=+d.split("-")[2];if(jb&&jq&&jq<jb)m--;if(m<0)return"";return m<24?`à ${m} mois`:`à ${Math.floor(m/12)} ans`}
  const n=q[0]-b[0];return n<0?"":n<1?"première année":`vers ${n} an${n>1?"s":""}`}
const legendeDe=(p,i)=>[date(i.date),agePhoto(p,i.date),i.legende].filter(Boolean).join(" · ")||"Sans date";
const poids=n=>n>1e6?(n/1e6).toFixed(1).replace(".",",")+" Mo":Math.max(1,Math.round(n/1e3))+" Ko";
const imgOk=s=>/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s||"")?s:"";
const cacheGd=new Map();
async function grande(id){if(cacheGd.has(id))return cacheGd.get(id);const g=imgOk(await rpc("arbre_photo",{p_id:id}));if(cacheGd.size>40)cacheGd.delete(cacheGd.keys().next().value);cacheGd.set(id,g);return g}

/* ---- Album d'une personne ---- */
async function vAlbum(f){
  const x=foyer,p=P.get(x);
  f.innerHTML=`<h1>Photos ${esc(de(prenom(p)))}</h1><div class="acts">${peutModifier(x)?'<button class="btn" data-o="photo">Ajouter une photo</button>':""}<button class="btn g" data-o="abandon">Retour</button></div><div id="alb"><p>Chargement…</p></div>`;
  try{const l=await rpc("arbre_album",{p_personne:x});if(edite!=="album"||foyer!==x||!$("#alb"))return;
    $("#alb").innerHTML=l.length?`${l.length>1?'<div class="acts"><button class="btn g" id="cmp">Avant / après</button></div>':""}<div class="gal">${l.map((i,n)=>`<button data-vi="${n}" aria-label="Agrandir : ${esc(legendeDe(p,i))}"><img src="${esc(imgOk(i.v))}" alt=""><small>${i.epingle?"📌 ":""}${esc([date(i.date),agePhoto(p,i.date)].filter(Boolean).join(", ")||"sans date")}</small></button>`).join("")}</div><p class="mute">La plus récente s'affiche dans l'arbre, sauf si une photo est épinglée 📌.</p>`:"<p>Aucune photo pour l'instant.</p>";
    $("#alb").onclick=e=>{const b=e.target.closest("[data-vi]");if(b)voir(l,+b.dataset.vi,x)};
    if($("#cmp"))$("#cmp").onclick=()=>comparer(l,x);
  }catch(e){erreur(e)}
}
function boite(){let d=$("#vis");if(!d){d=document.createElement("dialog");d.id="vis";document.body.append(d);d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-fx]"))fermerVis()})}
  if(!d.open)d.showModal?d.showModal():d.setAttribute("open","");d.onkeydown=null;document.body.append($("#msg"));return d}
function fermerVis(){const d=$("#vis");document.body.append($("#msg"));if(d){d.close?d.close():d.removeAttribute("open");d.innerHTML=""}}
function voir(l,n,x){
  const p=P.get(x),i=l[n],d=boite(),sien=!i.de||i.de===x,ed=peutModifier(x)&&sien,te=peutModifier(i.de||x),av=[...(sien?[]:[i.de]),...(i.avec||[])].filter(y=>y!==x&&P.has(y));
  d.innerHTML=`<div class="vt"><b>${esc(nom(p))}</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><img class="vg" src="${esc(imgOk(i.v))}" alt="${esc(nom(p)+", "+legendeDe(p,i))}"><p><span>${esc(legendeDe(p,i))}</span>${av.length?` · <span>avec ${esc(av.map(y=>nom(P.get(y))).join(", "))}</span>`:""}</p>
  <div class="acts">${l.length>1?'<button class="btn g" data-n="-1" aria-label="Photo précédente">◀</button><button class="btn g" data-n="1" aria-label="Photo suivante">▶</button>':""}${ed?`<button class="btn g" data-k="pin">${i.epingle?"Ne plus épingler":"Toujours afficher celle-ci"}</button><button class="btn g" data-k="leg">Date et légende</button><button class="btn g" data-k="del">Supprimer</button>`:""}${te?'<button class="btn g" data-k="tag">Qui est sur la photo ?</button>':""}</div><div id="vf"></div>`;
  if(i.g)grande(i.id).then(g=>{const e=d.querySelector(".vg");if(g&&e&&d.open&&d.dataset.i==i.id)e.src=g}).catch(()=>dire("Grande photo indisponible pour l'instant"));
  d.dataset.i=i.id;const va=k=>voir(l,(n+k+l.length)%l.length,x);
  d.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>va(+b.dataset.n));
  d.onkeydown=e=>{if(/INPUT|SELECT/.test(e.target.tagName)||l.length<2)return;if(e.key==="ArrowLeft")va(-1);if(e.key==="ArrowRight")va(1)};
  const env=async(b,t,c,m)=>{b.disabled=true;try{const r=await rpc("arbre_action",{p_type:t,p_personne:i.de||x,p_champs:{photo:i.id,...c}});await recharger();fermerVis();edite="album";majArbre();dire(r==="publie"?m:"Envoyé pour validation")}catch(e){b.disabled=false;if(e.message==="refus")fermerVis();erreur(e)}};
  d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{
    if(b.dataset.k==="pin")env(b,"photo_maj",{principale:!i.epingle},i.epingle?"La plus récente s'affichera":"Photo épinglée");
    if(b.dataset.k==="tag")identifier({...i,de:i.de||x},x,$("#vf"),env);
    if(b.dataset.k==="del"){if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Confirmer ?";return}env(b,"photo_suppr",{},"Photo supprimée")}
    if(b.dataset.k==="leg"){$("#vf").innerHTML=`<form>${champDate("x","Date de la photo (l'année suffit)",i.date)}<label for="xl">Légende</label><input class="inp" id="xl" maxlength="200" value="${esc(i.legende)}"><button class="btn">Enregistrer</button></form>`;
      $("#vf form").onsubmit=e=>{e.preventDefault();let t;try{t=lireDate("x")}catch(z){dire(String(z));return}env(e.target.querySelector(".btn"),"photo_maj",{date:t||null,legende:$("#xl").value.trim()||null},"Photo mise à jour")}}
  });
}
function comparer(l,x){
  const p=P.get(x),t=[...l].sort((a,b)=>(a.date||"0").localeCompare(b.date||"0")),d=boite(),dt=t.filter(i=>i.date),a0=t.indexOf(dt.length>1?dt[0]:t[0]),b0=t.length-1,op=s=>t.map((i,n)=>`<option value="${n}" ${n===s?"selected":""}>${esc(legendeDe(p,i))}</option>`).join("");
  d.innerHTML=`<div class="vt"><b>${esc(prenom(p))} : avant / après</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><div class="duo">${[a0,b0].map((s,k)=>`<div><img alt=""><select class="inp" aria-label="${k?"Après":"Avant"}">${op(s)}</select></div>`).join("")}</div>`;
  d.querySelectorAll(".duo>div").forEach(z=>{const s=z.querySelector("select"),m=z.querySelector("img"),go=()=>{const i=t[+s.value];m.src=imgOk(i.v);m.alt=legendeDe(p,i);if(i.g)grande(i.id).then(g=>{if(g&&t[+s.value]===i)m.src=g}).catch(()=>{})};s.onchange=go;go()});
}

/* ---- Taille et qualité automatiques ---- */
const toile=(l,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(l));c.height=Math.max(1,Math.round(h));const g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);return[c,g]};
function reduire(src,l,h){let c=src;while(c.width>l*2){const[n,g]=toile(c.width/2,c.height/2);g.drawImage(c,0,0,n.width,n.height);c=n}const[n,g]=toile(l,h);g.drawImage(c,0,0,n.width,n.height);return n}
function optimiser(c){ // au plus 1600 px et environ 400 Ko, sans jamais agrandir
  let k=Math.min(1,1600/Math.max(c.width,c.height)),q=.88,d;
  for(let i=0;i<12;i++){const r=reduire(c,c.width*k,c.height*k);for(q=.88;q>=.7;q-=.06){d=r.toDataURL("image/jpeg",q);if(d.length<=540000)return{d,l:r.width,h:r.height}}k*=.85}
  return{d,l:0,h:0};
}
function dateExif(b){ // date de prise de vue inscrite dans un JPEG
  try{const v=new DataView(b);if(v.getUint16(0)!==0xFFD8)return"";let p=2;
    while(p+4<v.byteLength){const m=v.getUint16(p),n=v.getUint16(p+2);if(m===0xFFE1&&v.getUint32(p+4)===0x45786966){const t=p+10,le=v.getUint16(t)===0x4949,u2=o=>v.getUint16(t+o,le),u4=o=>v.getUint32(t+o,le);
        const cherche=(o,tag)=>{for(let i=0,k=u2(o);i<k;i++)if(u2(o+2+i*12)===tag)return u4(o+10+i*12);return 0};
        const ex=cherche(u4(4),0x8769),d=ex&&cherche(ex,0x9003);if(!d)return"";const s=String.fromCharCode(...new Uint8Array(b,t+d,10)),r=/^(\d{4}):(\d\d):(\d\d)$/.exec(s);
        if(!r||+r[1]<1990||+r[1]>new Date().getFullYear()||+r[2]<1||+r[2]>12||+r[3]<1||+r[3]>31)return"";return`${r[1]}-${r[2]}-${r[3]}`}
      if((m&0xFF00)!==0xFF00||m===0xFFDA)return"";p+=2+n}}catch{}return"";
}
const lireDebut=async f=>{try{return dateExif(await f.slice(0,262144).arrayBuffer())}catch{return""}};
const ouvrirImage=f=>new Promise((a,b)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);a(i)};i.onerror=()=>{URL.revokeObjectURL(u);b()};i.src=u});
function source(im,rot){const L=im.naturalWidth||im.width,H2=im.naturalHeight||im.height,k=Math.min(1,4000/Math.max(L,H2)),l=L*k,h=H2*k,[c,g]=rot%2?toile(h,l):toile(l,h);g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.translate(c.width/2,c.height/2);g.rotate(rot*Math.PI/2);g.drawImage(im,-l/2,-h/2,l,h);return c}

/* ---- Ajouter une photo : 1. rogner, 2. cadrer la vignette ---- */
function vPhoto(f){
  const x=foyer;let im=null,fic=null,rot=0,src=null,R=null,car=false,prise="";
  const etape1=()=>{
    f.innerHTML=`<h1>Nouvelle photo ${esc(de(prenom(P.get(x))))}</h1><div id="chx"><label for="pf" class="mute">Prends une photo ou choisis-en une</label><input class="inp" type="file" id="pf" accept="image/*,.heic,.heif,.tif,.tiff,${EXT_RAW.map(e=>"."+e).join(",")}"><p class="mute" id="pw">JPG, PNG, HEIC, TIFF, WebP, RAW (NEF, CR2, ARW, DNG…) : converti en JPG automatiquement.</p></div>
    <div id="rog" hidden><p class="mute">Tire les coins pour rogner, glisse pour déplacer.</p><div id="crz"><canvas id="cr" class="ed" aria-label="Zone à garder"></canvas></div><div class="acts"><button class="btn g" id="pau">Autre photo</button><button class="btn g" data-z="tout">Tout garder</button><button class="btn g" data-z="car" aria-pressed="false">Carré</button><button class="btn g" data-z="rot">↻ Tourner</button></div></div>
    <div class="acts fin"><button class="btn" id="sv" disabled>Suivant</button><button class="btn g" data-o="album">Annuler</button></div>
    <p class="mute nt">La taille et la qualité sont réglées automatiquement.</p>`;
    $("#pf").onchange=async e=>{const g=e.target.files[0];if(!g)return;let q;$("#pw").textContent="Conversion de la photo…";try{q=await ouvrirPhoto(g)}catch(z){if($("#pw")){$("#pw").textContent="";e.target.value=""}dire(z.message==="reseau"?"Pas de connexion : réessaie":estRaw(g)?"Ce RAW ne contient pas d'aperçu JPG : exporte-le en JPG":"Image illisible : essaie en JPG ou PNG");return}if(!$("#rog"))return;
      im=q.im;$("#pw").textContent=q.petit?"RAW converti, mais son aperçu est petit : un export JPG sera plus net.":q.type?q.type+" converti en JPG.":"";fic=g;rot=q.rot;car=false;prise=q.date;if($("#rog"))monter()};
    $("#pau").onclick=()=>$("#pf").click();
    f.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const z=b.dataset.z;if(z==="rot"){rot=(rot+1)%4;monter();return}
      if(z==="car"){car=!car;b.setAttribute("aria-pressed",car);b.textContent=car?"Carré ✓":"Carré"}else{car=false;const q=f.querySelector('[data-z=car]');q.textContent="Carré";q.setAttribute("aria-pressed",false)}R=z==="tout"?tout():car?carre():R;dess()});
    $("#sv").onclick=()=>{const[c,g]=toile(R.l,R.h);g.drawImage(src,R.x,R.y,R.l,R.h,0,0,c.width,c.height);etape2(c)};
    brancher();if(im)monter(true);
  };
  const tout=()=>({x:0,y:0,l:src.width,h:src.height}),carre=()=>{const s=Math.min(R.l,R.h);return{x:R.x+(R.l-s)/2,y:R.y+(R.h-s)/2,l:s,h:s}};
  const monter=garde=>{if(!garde||!src){src=source(im,rot);R=tout();if(car)R=carre()}$("#rog").hidden=false;f.classList.add("pris");$("#sv").disabled=false;const c=$("#cr"),k=Math.min(640/src.width,720/src.height);c.width=Math.round(src.width*k);c.height=Math.round(src.height*k);dess();ajusterPhoto()};
  const dess=()=>{const c=$("#cr"),g=c.getContext("2d"),k=c.width/src.width;g.drawImage(src,0,0,c.width,c.height);g.fillStyle="rgba(0,0,0,.55)";const a=R.x*k,b=R.y*k,l=R.l*k,h=R.h*k;g.fillRect(0,0,c.width,b);g.fillRect(0,b+h,c.width,c.height-b-h);g.fillRect(0,b,a,h);g.fillRect(a+l,b,c.width-a-l,h);
    g.strokeStyle="#fff";g.lineWidth=3;g.strokeRect(a,b,l,h);g.fillStyle="#fff";for(const[u,v]of[[a,b],[a+l,b],[a,b+h],[a+l,b+h]]){g.beginPath();g.arc(u,v,13,0,7);g.fill()}};
  const brancher=()=>{const c=$("#cr");let m=null;
    const pos=e=>{const r=c.getBoundingClientRect(),k=src.width/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k,k]};
    c.onpointerdown=e=>{const[u,v,k]=pos(e),t=34*k,co=[[0,0],[1,0],[0,1],[1,1]].map(q=>[q,Math.hypot(u-R.x-q[0]*R.l,v-R.y-q[1]*R.h)]).sort((a,b)=>a[1]-b[1])[0];m={u,v,r:{...R},q:co[1]<t?co[0]:null};c.setPointerCapture(e.pointerId)};
    c.onpointermove=e=>{if(!m)return;const[u,v]=pos(e),dx=u-m.u,dy=v-m.v,r=m.r,min=Math.min(80,src.width/4,src.height/4);
      if(!m.q)R={...r,x:Math.max(0,Math.min(src.width-r.l,r.x+dx)),y:Math.max(0,Math.min(src.height-r.h,r.y+dy))};
      else{const[a,b]=m.q,fx=a?r.x:r.x+r.l,fy=b?r.y:r.y+r.h;let l=Math.max(min,Math.min(a?src.width-fx:fx,a?r.l+dx:r.l-dx)),h=Math.max(min,Math.min(b?src.height-fy:fy,b?r.h+dy:r.h-dy));if(car)l=h=Math.min(l,h);R={x:a?fx:fx-l,y:b?fy:fy-h,l,h}}dess()};
    c.onpointerup=c.onpointercancel=()=>m=null};
  const etape2=c=>{
    const o=optimiser(c),T=280;let k0=Math.max(T/c.width,T/c.height),k=k0,ox=(T-c.width*k)/2,oy=(T-c.height*k)*(c.height>c.width?.2:.5),pt=null;
    f.innerHTML=`<h1>Vignette de l'arbre</h1><p class="mute">Cadre le visage : c'est ce qu'on verra dans l'arbre. La photo entière reste dans l'album.</p><canvas id="cv" class="ed" width="${T}" height="${T}" aria-label="Cadrage de la vignette"></canvas><label for="zo" class="mute">Zoom</label><input type="range" id="zo" min="1" max="6" step="0.01" value="1" style="width:100%">
    ${champDate("x","Date de la photo (l'année suffit)",prise)}<label for="xl">Légende (facultatif)</label><input class="inp" id="xl" maxlength="200" autocomplete="off">
    <p class="mute nt">Optimisée : ${poids(fic.size)} → ${poids(o.d.length*.75)}, ${o.l} × ${o.h}</p><div class="acts fin"><button class="btn" id="po">Enregistrer</button><button class="btn g" id="rt">Retour</button></div>
    <p class="mute">Moins de 18 ans, ou date de naissance inconnue : photos visibles seulement par les administrateurs et la famille proche.</p>`;
    f.classList.remove("pris");f.scrollTop=0;const cv=$("#cv"),g=cv.getContext("2d"),d2=()=>{const w=c.width*k,h=c.height*k;ox=Math.min(0,Math.max(T-w,ox));oy=Math.min(0,Math.max(T-h,oy));g.imageSmoothingQuality="high";g.fillStyle="#fff";g.fillRect(0,0,T,T);g.drawImage(c,ox,oy,w,h)};d2();
    $("#zo").oninput=e=>{const n=k0*e.target.value;ox=T/2-(T/2-ox)*n/k;oy=T/2-(T/2-oy)*n/k;k=n;d2()};
    cv.onpointerdown=e=>{pt=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!pt)return;const r=T/cv.getBoundingClientRect().width;ox+=(e.clientX-pt[0])*r;oy+=(e.clientY-pt[1])*r;pt=[e.clientX,e.clientY];d2()};cv.onpointerup=cv.onpointercancel=()=>pt=null;
    $("#rt").onclick=etape1;
    $("#po").onclick=e=>{let t;try{t=lireDate("x")}catch(z){dire(String(z));return}const[n,h]=toile(T,T),sx=-ox/k,sy=-oy/k;h.drawImage(reduireZone(c,sx,sy,T/k,T/k),0,0,T,T);let q=.86,v;do{v=n.toDataURL("image/jpeg",q);q-=.1}while(v.length>88000&&q>.2);
      agir(e.target,"photo",x,{vignette:v,grande:o.d,date:t||null,legende:$("#xl").value.trim()||null},"Photo ajoutée")};
  };
  etape1();
}
// La photo prend exactement la place libre, sans jamais dépasser
function ajusterPhoto(){const c=$("#cr"),z=$("#crz");if(!c||!z||$("#rog").hidden)return;c.style.width=c.style.height="0";const L=z.clientWidth,H=TEL.matches?z.clientHeight:innerHeight*.5,k=Math.min(L/c.width,H/c.height);c.style.width=Math.floor(c.width*k)+"px";c.style.height=Math.floor(c.height*k)+"px"}
addEventListener("resize",ajusterPhoto);
function reduireZone(c,x,y,l,h){const[z,g]=toile(l,h);g.drawImage(c,x,y,l,h,0,0,z.width,z.height);return z.width>560?reduire(z,280,280):z}

/* ---- Anecdotes ---- */
let anecEdit=null;
const blocAnec=(a,avec)=>`<div class="bloc an">${avec?`<b>${esc(P.has(a.personne)?nom(P.get(a.personne)):"?")}</b>`:""}<p class="tx">${esc(a.texte)}</p><p class="mute">${esc(a.auteur||"?")}, le ${new Date(a.cree_le).toLocaleDateString(LOC)}${a.prive?" · 🔒 visible par toi seul":""}${a.etat==="attente"?" · en attente de validation":""}</p>${avec?`<div class="acts"><button class="btn g" data-p="${esc(a.personne)}">Voir la fiche</button></div>`:a.a_moi||D.role==="admin"?`<div class="acts"><button class="btn g" data-ae="${Number(a.id)}">Modifier</button><button class="btn g" data-as="${Number(a.id)}">Supprimer</button></div>`:""}</div>`;
async function chargerAnecdotes(x){
  const z=$("#anec");if(!z)return;
  try{const l=await rpc("arbre_anecdotes",{p_personne:x});const q=$("#anec");if(!q||q.dataset.x!==x)return;
    q.innerHTML=l.map(a=>blocAnec(a)).join("")||'<p class="mute">Aucune pour l\'instant. Un souvenir à raconter ?</p>';
    q.onclick=async e=>{const m=e.target.closest("[data-ae]"),s=e.target.closest("[data-as]");
      if(m){anecEdit=l.find(a=>a.id===+m.dataset.ae);edite="anecdote";vFiche()}
      if(s){if(!s.dataset.ok){s.dataset.ok=1;s.textContent="Confirmer ?";return}envAnec(s,"supprimer",x,+s.dataset.as)}}}
  catch(e){if(e.message==="refus")erreur(e);else if($("#anec"))$("#anec").innerHTML='<p class="mute">Anecdotes indisponibles pour l\'instant.</p>'}
}
async function envAnec(b,act,x,id,t,pv){b.disabled=true;
  try{const r=await rpc("arbre_anecdote",{p_action:act,p_personne:x,p_id:id??null,p_texte:t??null,p_prive:!!pv});await recharger();edite=false;anecEdit=null;majArbre();dire(r==="publie"?(act==="supprimer"?"Anecdote supprimée":"Anecdote enregistrée"):"Envoyé pour validation")}
  catch(e){b.disabled=false;erreur(e)}}
function vAnecdote(f){
  const x=foyer,a=anecEdit;
  f.innerHTML=`<h1>${a?"Modifier l'anecdote":"Une anecdote sur "+esc(prenom(P.get(x)))}</h1><form><label for="at">Ton texte</label><textarea class="inp" id="at" rows="9" maxlength="2000">${esc(a?.texte)}</textarea><p class="mute" id="ac"></p>
  ${a?"":'<label class="coche"><input type="checkbox" id="ap"> Visible par moi seul</label>'}<div class="acts"><button class="btn">Enregistrer</button><button type="button" class="btn g" data-o="abandon">Annuler</button></div></form>`;
  const n=()=>$("#ac").textContent=`${$("#at").value.length} sur 2000`;$("#at").oninput=n;n();$("#at").focus();
  f.querySelector("form").onsubmit=e=>{e.preventDefault();const t=$("#at").value.trim();if(!t){dire("Écris d'abord ton texte");return}envAnec(e.target.querySelector(".btn"),a?"modifier":"ajouter",x,a?.id,t,$("#ap")?.checked)};
}
async function vAnecdotes(){
  page(`<h1>Dernières anecdotes</h1><p class="mute">Pour en écrire une : ouvre une fiche, puis « Écrire une anecdote ».</p><div id="res" class="liste"><p>Chargement…</p></div>`);
  try{const l=await rpc("arbre_anecdotes",{p_personne:null});if(vue!=="anecdotes")return;$("#res").innerHTML=l.map(a=>blocAnec(a,true)).join("")||"<p>Aucune anecdote pour l'instant.</p>"}catch(e){erreur(e)}
}

/* ---- Export complet : arbre + photos + anecdotes, dans un ZIP ---- */
const TCRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^c>>>1:c>>>1;t[i]=c>>>0}return t})();
const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=TCRC[(c^b[i])&255]^c>>>8;return(c^0xFFFFFFFF)>>>0};
async function zipper(l){ // [{nom,data:Blob}] sans compression : les JPEG le sont déjà
  const parts=[],cent=[];let o=0;const d=new Date(),h=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,j=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
  for(const e of l){const n=new TextEncoder().encode(e.nom),b=new Uint8Array(await e.data.arrayBuffer()),c=crc(b);
    const t=(sig,cd)=>{const v=new DataView(new ArrayBuffer(cd?46:30));let p=0;const w2=x=>{v.setUint16(p,x,true);p+=2},w4=x=>{v.setUint32(p,x,true);p+=4};w4(sig);if(cd)w2(20);w2(20);w2(0x800);w2(0);w2(h);w2(j);w4(c);w4(b.length);w4(b.length);w2(n.length);w2(0);if(cd){w2(0);w2(0);w2(0);w4(0);w4(o)}return v.buffer};
    parts.push(t(0x04034b50),n,e.data);cent.push(t(0x02014b50,1),n);o+=30+n.length+b.length}
  const cb=new Blob(cent),f=new DataView(new ArrayBuffer(22));f.setUint32(0,0x06054b50,true);f.setUint16(8,l.length,true);f.setUint16(10,l.length,true);f.setUint32(12,cb.size,true);f.setUint32(16,o,true);
  return new Blob([...parts,cb,f.buffer],{type:"application/zip"});
}
function telecharger(b,n){const a=document.createElement("a"),u=URL.createObjectURL(b);a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
const jour=()=>new Date().toLocaleDateString("sv");
const parPers=(l,f)=>{const m=new Map();for(const e of l){if(!m.has(e.personne))m.set(e.personne,[]);m.get(e.personne).push(f(e))}return m};
const notesDe=e=>parPers(e.anecdotes,a=>`${a.texte}\n(${a.auteur||"?"}, ${new Date(a.cree).toLocaleDateString(LOC)})`);
async function sauver(b){b.disabled=true;try{const e=await rpc("arbre_export",{});telecharger(new Blob(["\ufeff"+gedcom({notes:notesDe(e)})],{type:"text/plain;charset=utf-8"}),"arbre-mazouz-"+jour()+".ged")}catch(e){erreur(e)}b.disabled=false}
function vExport(){
  if(D.role!=="admin"){aller("arbre");return}
  let ged=null,fic=null;
  page(`<h1>Export complet</h1><p>Un fichier ZIP avec l'arbre à jour, toutes les photos, les souvenirs audio et les anecdotes. Sert de sauvegarde, et pour Ancestry en passant par RootsMagic. Les notes « visible par moi seul » n'y sont pas.</p>
  <div class="bloc"><b>Facultatif : photos d'origine</b><p class="mute">Sur ton ordinateur, choisis le fichier Ancestry (.zip ou .ged) et le dossier Famille Mazouz_media. Sinon, l'export prend les photos de l'appli.</p><input class="inp" type="file" id="ig" accept=".ged,.zip" aria-label="Fichier Ancestry"><input class="inp" type="file" id="id" webkitdirectory multiple aria-label="Dossier des photos"></div>
  <p id="ie" role="status"></p><div class="acts"><button class="btn" id="ib">Préparer l'export</button></div>`);
  const etat=t=>$("#ie")&&($("#ie").textContent=t);
  $("#ig").onchange=async e=>{try{ged=lireGed(await texteGed(e.target.files[0]));etat("Fichier Ancestry lu.")}catch{ged=null;etat("Fichier non reconnu.")}};
  $("#id").onchange=e=>{fic=[...e.target.files].filter(f=>/\.(jpe?g|png)$/i.test(f.name));etat(fic.length+" photos d'origine trouvées.")};
  $("#ib").onclick=async()=>{const b=$("#ib");b.disabled=true;
    try{const e=await rpc("arbre_export",{}),M=ged&&fic?(await associer(ged,fic)).M:new Map(),l=[],med=new Map();let n=0,rate=0,orig=0;
      for(const i of e.photos){if(vue!=="export")return;if(!P.has(i.personne))continue;etat(`Photo ${++n} sur ${e.photos.length}… Garde cette page ouverte.`);
        let data=i.source&&M.get(i.source);if(data)orig++;else{let u="";for(let k=0;k<3&&!u;k++)try{u=imgOk(await rpc("arbre_photo",{p_id:i.id}))}catch(z){if(z.message==="refus")throw z;await new Promise(r=>setTimeout(r,1200))}
          if(!u){rate++;continue}const s=atob(u.slice(23)),a=new Uint8Array(s.length);for(let k=0;k<s.length;k++)a[k]=s.charCodeAt(k);data=new Blob([a])}
        const nm=`photos/${String(i.id).padStart(5,"0")}_${plat(nom(P.get(i.personne))).replace(/[^a-z0-9]+/g,"_").slice(0,40)}.${/\.png$/i.test(data.name||"")?"png":"jpg"}`;l.push({nom:nm,data});
        for(const y of[i.personne,...(i.avec||[])]){if(!med.has(y))med.set(y,[]);med.get(y).push({...i,prim:i.prim&&y===i.personne,nom:nm})}}
      let ns=0;for(const s of e.sons||[]){if(vue!=="export")return;if(!P.has(s.personne))continue;etat(`Souvenir audio ${++ns} sur ${e.sons.length}…`);try{l.push({nom:`audios/${String(s.id).padStart(4,"0")}_${plat(nom(P.get(s.personne))+" "+(s.titre||"")).replace(/[^a-z0-9]+/g,"_").slice(0,60)}.${{"audio/mp4":"m4a","audio/x-m4a":"m4a","audio/webm":"webm","audio/ogg":"ogg","audio/mpeg":"mp3"}[s.mime]||s.mime.split("/")[1]}`,data:enBlob(await rpc("arbre_son",{p_id:s.id}))})}catch(z){if(z.message==="refus")throw z;rate++}}
      etat("Création du ZIP…");l.unshift({nom:"Arbre Mazouz.ged",data:new Blob(["\ufeff"+gedcom({notes:notesDe(e),photos:med})])});
      const tr=[];if(D.lot12){const q=(await rpc("arbre_traditions",{})).filter(t=>t.etat==="publie");for(const t of q){if(!t.photo)continue;const u=imgOk(await rpc("arbre_tradition_photo",{p_id:t.id}));if(u){const s=atob(u.slice(23)),a=new Uint8Array(s.length);for(let k=0;k<s.length;k++)a[k]=s.charCodeAt(k);tr.push({nom:`traditions/${String(t.id).padStart(4,"0")}.jpg`,data:new Blob([a])})}}
        if(q.length)tr.push({nom:"traditions/Recettes et traditions.txt",data:new Blob(["\ufeff"+q.map(t=>`${t.titre}${P.has(t.personne)?" ("+nom(P.get(t.personne))+")":""}\r\n\r\n${t.texte}${t.photo?"\r\n\r\nPhoto : "+String(t.id).padStart(4,"0")+".jpg":""}`).join("\r\n\r\n----------\r\n\r\n")])})}
      telecharger(await zipper([...l,...tr]),"arbre-mazouz-complet-"+jour()+".zip");etat(`Terminé : ${l.length-1-ns} photos${ns?` et ${ns} souvenirs audio`:""}${orig?", dont "+orig+" d'origine":""}${rate?", "+rate+" en erreur":""}.`);if(D.lot12)rpc("arbre_export_fait",{}).catch(()=>{})}
    catch(z){z.message==="refus"?erreur(z):etat("Export interrompu : vérifie internet, puis réessaie.")}
    if($("#ib"))$("#ib").disabled=false};
}
