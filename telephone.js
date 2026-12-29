// Téléphone et ordinateur : trois affichages qui tiennent à l'écran, en plus de l'arbre. Une famille par page, liste, vue d'ensemble
const DEBOUT=matchMedia("(max-width:760px) and (orientation:portrait)");
const TEL=matchMedia("(max-width:760px) and (orientation:portrait),(orientation:landscape) and (max-height:520px)"),MODES=[["famille","Famille"],["liste","Liste"],["ensemble","Ensemble"],["arbre","Arbre"]];
let telNav=false,telU=null,telPivot=null,telRoot=null,telO=new Set(),telLarge=false,telVu="";
// Un choix retenu pour chaque type d'écran : « Famille » au départ sur téléphone, « Arbre » sur ordinateur
const modeDe={t:"famille",o:"arbre"},ecran=()=>TEL.matches?"t":"o",mode=()=>modeDe[ecran()],cleMode=()=>TEL.matches?"arbre_mode":"arbre_mode_ordi";
try{for(const[k,c]of[["t","arbre_mode"],["o","arbre_mode_ordi"]]){const m=localStorage.getItem(c);if(MODES.some(e=>e[0]===m))modeDe[k]=m}}catch{}
const telActif=()=>mode()!=="arbre";
const annee=p=>{const a=an(p.b,p.bb)||"";const d=an(p.d,p.db);return p.m&&d?(a||"?")+" – "+d:a};
const tcell=(x,o={})=>{const p=P.get(x),go=o.go&&famsP(x).length,k=couleur(x);return`<button class="tc ${x===foyer?"sel":""} ${p.m?"dc":""}" ${go?"data-tg":"data-ta"}="${esc(x)}" ${k?`style="--fa:${k}"`:""}>${avatar(x)}<b class="tx">${esc(o.nom?nom(p):prenom(p))}</b>${o.an===0?"":`<small>${esc(annee(p))||"&nbsp;"}</small>`}${go?`<em aria-label="Voir sa famille">${enfantsDe(x).length||""}›</em>`:""}</button>`};
function vTel(){
  document.body.classList.toggle("telm",vue==="arbre");app.classList.toggle("tel",telActif());
  if(vue!=="arbre"||!$("#fiche")){immersif(false);return}
  if(!$("#tel")){$("#modes")?.remove();$("#fiche").insertAdjacentHTML("beforebegin",'<div id="tel"></div><div id="modes" role="group" aria-label="Affichage"></div>');telVu="";$("#tel").addEventListener("scroll",defile,{passive:true});glisser($("#tel"))}
  const mo=$("#modes"),dh=!!mo.closest("#haut");if(DEBOUT.matches&&!dh)$("#haut").append(mo);else if(!DEBOUT.matches&&dh)$("#tel").after(mo);
  mo.innerHTML=MODES.map(([k,t])=>`<button data-tm="${k}" aria-pressed="${k===mode()}">${t}</button>`).join("");
  const z=$("#tel");if(mode()==="arbre"){z.innerHTML="";immersif(false);return}
  const y=telVu===mode()&&mode()!=="famille"?z.scrollTop:0;z.className=mode();z.innerHTML=({famille:telFamille,liste:telListe,ensemble:telEnsemble})[mode()]();z.scrollTop=y;
  if(telVu!==mode()&&mode()==="liste")z.querySelector(".sel")?.scrollIntoView({block:"center"});telVu=mode();chargerPhotos();
}

/* ---- 1. Une famille par page ---- */
function telFamille(){
  const x=famsP(foyer).length||!parents(foyer).length?foyer:parents(foyer)[0];if(x!==telPivot){telPivot=x;telU=null}
  let U=famsP(x);if(telU&&!U.includes(telU))telU=null;const f=telU||U.find(f=>FA.get(f).E.includes(foyer))||U.find(f=>!exU(f)&&FA.get(f).E.length)||U[0],F=f?FA.get(f):{P:[x],E:[]};
  const C=[x,...F.P.filter(y=>y!==x&&!cache(y))],E=F.E,n=E.length,haut=C.map(y=>{const l=parents(y);return l.length?`<button class="tup" data-tg="${esc(l[0])}" data-tr2="${esc(y)}"><span>▲</span> <span class="tx">${esc(l.map(z=>prenom(P.get(z))).join(" + "))}</span></button>`:""}).join("");
  const fr=freresDe(x),i=fr.indexOf(x),pv=fr[i-1],sv=fr[i+1],s=D.unions?.[f],sg=SIGNES[s]||SIGNES.autre;
  return`<div class="thaut">${haut||'<span class="mute">Parents non notés</span>'}</div>
  <div class="tcouple ${C.length>1?"":"seul"}">${tcell(C[0],{nom:1})}${C[1]?`<svg class="tsg ${sg[0]}" viewBox="0 0 24 24" role="img" aria-label="${STATUT[s]||"Statut non précisé"}">${sg[1]}</svg>${tcell(C[1],{nom:1})}`:""}</div>
  ${U.length>1?`<div class="tun">${U.map(u=>{const o=FA.get(u).P.find(y=>y!==x);return`<button data-tu="${esc(u)}" aria-pressed="${u===f}"><span>Avec</span> <span class="tx">${esc(o?prenom(P.get(o)):"?")}</span></button>`}).join("")}</div>`:""}
  <p class="tnb">${n?`${n} enfant${n>1?"s":""}`:"Aucun enfant noté"}</p><div class="tgr ${n>12?"g5":n>6?"g4":"g3"}">${E.map(y=>tcell(y,{go:1})).join("")}</div>
  ${fr.length>1?`<div class="tpg"><button data-tg="${esc(pv||"")}" ${pv?"":"disabled"}><span>‹</span> <span class="tx">${esc(pv?prenom(P.get(pv)):"")}</span></button><small dir="ltr">${i+1} / ${fr.length}</small><button data-tg="${esc(sv||"")}" ${sv?"":"disabled"}><span class="tx">${esc(sv?prenom(P.get(sv)):"")}</span> <span>›</span></button></div>`:""}`;
}
const freresDe=x=>{const f=famsE(x)[0];return f?FA.get(f).E:[x]};
function glisser(z){let a=null;
  z.addEventListener("touchstart",e=>{a=e.touches.length===1&&mode()==="famille"?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
  z.addEventListener("touchend",e=>{if(!a)return;const t=e.changedTouches[0],dx=t.clientX-a[0],dy=t.clientY-a[1];a=null;if(Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy))return;
    const fr=freresDe(telPivot),y=fr[fr.indexOf(telPivot)+((dx<0)!==(LG==="ar")?1:-1)];if(y)telAller(y)},{passive:true})}

/* ---- 2. Liste ---- */
const descendDe=(r,x)=>{const c=new Map([[r,null]]),q=[r];while(q.length){const a=q.shift();if(a===x)break;for(const b of enfantsDe(a))if(!c.has(b)){c.set(b,a);q.push(b)}}return c.has(x)?c:null};
function telListe(){
  let vis=foyer,c=telRoot&&P.has(telRoot)?descendDe(telRoot,vis)||conjointsDe(vis).map(([,y])=>descendDe(telRoot,y)).find(Boolean):null;
  if(!c){telRoot=aine(vis);telO=new Set([telRoot]);c=descendDe(telRoot,vis)}
  if(telVu!=="liste"&&c?.has(vis))for(let y=c.get(vis);y;y=c.get(y))telO.add(y);
  const vus=new Set(),b=(y,av=true)=>`<button class="tn ${y===foyer?"sel":""}" data-ta="${esc(y)}">${av?avatar(y):""}<span class="tx">${esc(prenom(P.get(y)))}</span></button>`;
  const lg=(x,p)=>{if(vus.has(x))return"";vus.add(x);const E=enfantsDe(x),o=telO.has(x),k=couleur(x);
    return`<div class="tl" style="padding-inline-start:${Math.min(p,9)*13}px;${k?`--fa:${k}`:""}">${E.length?`<button class="tch" data-to="${esc(x)}" aria-expanded="${o}" aria-label="${o?"Fermer":"Ouvrir"}">${o?"▾":"▸"}</button>`:'<i class="tch"></i>'}${b(x)}${conjointsDe(x).filter(([,y])=>!cache(y)).map(([,y],i,l)=>`<i class="tpl">+</i>${b(y,l.length<2)}`).join("")}<small>${E.length&&!o?E.length+" ›":esc(annee(P.get(x)))}</small></div>${o?E.map(y=>lg(y,p+1)).join(""):""}`};
  return`<div class="tbar">${parents(telRoot).length?`<button data-tz="haut"><span>▲</span> <span class="tx">${esc(parents(telRoot).map(y=>prenom(P.get(y))).join(" + "))}</span></button>`:""}<button data-tz="tout">Tout ouvrir</button><button data-tz="rien">Tout fermer</button></div>${lg(telRoot,0)}`;
}

/* ---- 3. Vue d'ensemble ---- */
function telEnsemble(){
  const G=new Map([[foyer,0]]);let q=[foyer];
  for(let n=telLarge?4:2;n--;){const s=[];for(const x of q){const g=G.get(x),v=(y,d)=>{if(!G.has(y)&&!cache(y)){G.set(y,g+d);s.push(y)}};for(const f of famsE(x)){FA.get(f).P.forEach(y=>v(y,1));FA.get(f).E.forEach(y=>v(y,0))}for(const f of famsP(x)){FA.get(f).P.forEach(y=>v(y,0));FA.get(f).E.forEach(y=>v(y,-1))}}q=s}
  const L=new Map();for(const[x,g]of G){if(!L.has(g))L.set(g,[]);L.get(g).push(x)}
  const T={3:"Arrière-grands-parents",2:"Grands-parents et leur génération",1:"Parents, oncles et tantes",0:"Même génération","-1":"Enfants, neveux et nièces","-2":"Petits-enfants"},rang2=new Map();
  // chaque génération suit l'ordre de ses parents, puis l'âge ; le conjoint reste à côté
  const ranger=(l,g)=>{const c=x=>{const p=parents(x).map(y=>rang2.get(y)).filter(v=>v!==undefined);return p.length?Math.min(...p):1e6},s=parAge(l).map((x,i)=>[c(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2]),o=[],v=new Set();for(const x of s){if(v.has(x)||c(x)===1e6&&conjointsDe(x).some(([,y])=>l.includes(y)&&!v.has(y)&&c(y)<1e6))continue;v.add(x);o.push(x);for(const[,y]of conjointsDe(x))if(l.includes(y)&&!v.has(y)){v.add(y);o.push(y)}}o.forEach((x,i)=>rang2.set(x,i));return o};
  return`<div class="tbar"><span class="mute"><span>Autour de</span> <b class="tx">${esc(prenom(P.get(foyer)))}</b></span><button data-tz="large" aria-pressed="${telLarge}">Famille élargie</button></div>${[...L].sort((a,b)=>b[0]-a[0]).map(([g,l])=>`<p class="tnb"><span>${T[g]||"Génération "+(g>0?"+":"")+g}</span> · ${l.length}</p><div class="tmo">${ranger(l,g).map(x=>tcell(x,{an:0})).join("")}</div>`).join("")}`;
}

/* ---- Gestes et mémoire ---- */
function telAller(x,fiche=false){if(!P.has(x))return;telNav=!fiche;aller("arbre",x);telNav=false}
function changerMode(m){modeDe[ecran()]=m;telVu="";try{localStorage.setItem(cleMode(),m)}catch{}if(TEL.matches)ficheOuverte=false;if(m==="arbre"&&dessin&&!dessin.pose.has(foyer)){centrerSur(foyer);calcul();dessiner()}vFiche();if(m==="arbre"&&dessin)amener(foyer,true)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-tm],[data-tg],[data-ta],[data-tu],[data-to],[data-tz]");if(!b||!b.closest("#tel,#modes"))return;const d=b.dataset;
  if(d.tm)changerMode(d.tm);else if(d.tg)telAller(d.tg);else if(d.ta)telAller(d.ta,true);else if(d.tu){telU=d.tu;vTel()}
  else if(d.to){telO.has(d.to)?telO.delete(d.to):telO.add(d.to);vTel()}
  else if(d.tz==="large"){telLarge=!telLarge;vTel()}
  else if(d.tz==="haut"){const a=telRoot,l=parents(a);telRoot=l.find(y=>P.get(y).s==="M")||l[0];telO.add(telRoot);vTel()}
  else if(d.tz==="tout"){const q=[telRoot];telO=new Set();while(q.length){const x=q.pop();if(telO.has(x))continue;telO.add(x);q.push(...enfantsDe(x))}vTel()}
  else if(d.tz==="rien"){telO=new Set([telRoot]);vTel()}});
// Les barres du haut s'effacent quand on descend, reviennent quand on remonte
let dy0=0,dT=0;function immersif(o){document.body.classList.toggle("immersif",o);dT=Date.now()}
function defile(){const z=$("#tel"),y=z.scrollTop;if(!TEL.matches)return;if(Date.now()-dT<350){dy0=y;return}
  if(y<12)immersif(false);else if(y-dy0>24&&z.scrollHeight-z.clientHeight>260)immersif(true);else if(dy0-y>24)immersif(false);else return;dy0=y}
TEL.addEventListener("change",()=>{if(D&&vue==="arbre"){telVu="";if(!edite)vFiche();else vTel();if(!telActif()&&dessin)amener(foyer,true)}});

DEBOUT.addEventListener("change",()=>{if(D&&vue==="arbre")vTel()});
