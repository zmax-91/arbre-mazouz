// Lot 14 : cases à cocher, dates tapées librement ou choisies au calendrier, pays de naissance, âge, double clic
/* ---- Deux cases, une seule cochée à la fois ---- */
const choix2=(id,v,l,plus="")=>`<input type="hidden" id="${id}" ${plus} value="${esc(l.some(o=>o[0]===v)?v:"")}"><span class="chx">${l.map(([k,t,lg])=>`<label class="coche" ${lg?`title="${lg}"`:""}><input type="checkbox" data-sx="${id}" value="${k}" ${lg?`aria-label="${lg}"`:""} ${k===v?"checked":""}> <span ${lg?'class="tx"':""}>${t}</span></label>`).join("")}</span>`;
const HF={ar:["ذ","أ"],nl:["M","V"]}[LG]||["H","F"]; // initiales, pour gagner de la place
// Titre et boutons toujours visibles en haut du formulaire
const entete=(t,ok="Enregistrer")=>`<div class="ehaut"><h1>${t}</h1><button class="btn" id="ok">${ok}</button><button type="button" class="btn g" data-o="abandon">Annuler</button></div>`;
const champSexe=(v,id="es")=>`<fieldset class="lm"><legend class="hv">Sexe</legend><span class="lb" aria-hidden="true">Sexe</span>${choix2(id,v,[["M",HF[0],"Homme"],["F",HF[1],"Femme"]])}</fieldset>`;
const champSituation=p=>D.lot14?choix2("esi",p.si,[["retraite","Retraité"],["etudiant","Étudiant"]]):"";
const situation=p=>p.si==="retraite"?(p.s==="F"?"Retraitée":"Retraité"):p.si==="etudiant"?(p.s==="F"?"Étudiante":"Étudiant"):"";
document.addEventListener("change",e=>{const z=e.target;if(!z.dataset?.sx)return;const h=$("#"+z.dataset.sx);
  document.querySelectorAll(`[data-sx="${z.dataset.sx}"]`).forEach(o=>{if(o!==z)o.checked=false});h.value=z.checked?z.value:"";h.dispatchEvent(new Event("change"))});

/* ---- Lieu et pays ---- */
const LPAYS=["Maroc","France","Pays-Bas","Belgique","Algérie","Tunisie","Espagne","Allemagne","Italie","Suisse","Royaume-Uni","Canada","États-Unis","Laos","Sénégal","Turquie"];
const champLieu=(bl,bp)=>`<div class="${D.lot14?"deux":""}"><div><label for="ebl">${D.lot14?"Ville de naissance":"Lieu de naissance"}</label><input class="inp" id="ebl" maxlength="120" autocomplete="off" value="${esc(bl)}"></div>${D.lot14?`<div><label for="ebp">Pays (facultatif)</label><input class="inp" id="ebp" maxlength="120" autocomplete="off" list="lpays" value="${esc(bp)}"><datalist id="lpays">${[...new Set([...LPAYS,...[...P.values()].map(p=>p.bp).filter(Boolean)])].map(n=>`<option value="${esc(n)}">`).join("")}</datalist></div>`:""}</div>`;
const pays=t=>t?t[0].toUpperCase()+t.slice(1):t;
const lieuN=p=>p.bp&&!plat(p.bl||"").includes(plat(p.bp))?[p.bl,p.bp].filter(Boolean).join(", "):p.bl||"";

/* ---- Dates ---- « 20-06-77 », « 20/06/1977 », « 200677 », « juin 1977 », « 20 juin 77 », « 1977 » */
const MOIS_FR=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
function lisDate(t){
  t=t.trim().toLowerCase().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/^le /,"").replace(/^1er\b/,"1").replace(/[\/.,\-\s]+/g," ").trim();if(!t)return"";
  if(/^\d{6}$|^\d{8}$/.test(t))t=t.slice(0,2)+" "+t.slice(2,4)+" "+t.slice(4);
  let l=t.split(" ");if(/^\d{4}$/.test(l[0])&&l.length>1)l.reverse();
  const E="Date non reconnue : écris 20-06-77, 20/06/1977 ou 1977";if(l.length>3)throw E;
  let a=l.pop(),m=l.pop(),j=l.pop();
  if(!/^(\d\d|\d{4})$/.test(a))throw E;
  if(m!==undefined&&!/^\d{1,2}$/.test(m)){const w=plat(m),q=n=>[MOIS,MOIS_FR].map(L=>L.map((x,i)=>n(plat(x))?i:-1).filter(i=>i>=0)).find(r=>r.length===1);const r=q(x=>x===w)||w.length>2&&q(x=>x.startsWith(w));if(!r)throw E;m=r[0]+1}
  if(j!==undefined&&!/^\d{1,2}$/.test(j))throw E;
  const an0=new Date().getFullYear();
  if(a.length===2){if(j===undefined&&+a<=31)throw"Année à 4 chiffres, par exemple 1977";a=String(+a>an0%100?1900+ +a:2000+ +a)}
  if(!/^(1[5-9]|20)\d\d$/.test(a))throw"Année à 4 chiffres, par exemple 1977";
  if(m!==undefined&&(+m<1||+m>12))throw E;
  if(j!==undefined&&(+j<1||+j>new Date(+a,+m,0).getDate()))throw"Ce jour n'existe pas dans ce mois";
  const r=[a,m&&String(m).padStart(2,"0"),j&&String(j).padStart(2,"0")].filter(Boolean).join("-"),n=new Date(),auj=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0")].join("-");
  if(r>auj.slice(0,r.length))throw"Cette date est dans le futur";
  return r;
}
const champDate=(id,t,iso,brut)=>{const v=iso?date(iso):"";return`<fieldset><legend>${t}${brut?` (noté « ${esc(brut)} »)`:""}</legend><div class="dt"><input class="inp" id="${id}t" data-date data-iso="${esc(iso)}" data-txt="${esc(v)}" value="${esc(v)}" maxlength="30" autocomplete="off" placeholder="20-06-77 ou 1977" aria-label="${t}"><button type="button" class="btn g" data-cal="${id}" aria-label="Ouvrir le calendrier" aria-expanded="false"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2v5M16 2v5"/></svg></button></div><div class="cal" id="${id}c" hidden></div></fieldset>`};
function lireDate(id){const z=$("#"+id+"t");return z.dataset.txt&&z.value===z.dataset.txt?z.dataset.iso:lisDate(z.value)}
function ecrireDate(z,iso){const v=iso?date(iso):"";z.dataset.iso=iso;z.dataset.txt=v;z.value=v;z.removeAttribute("aria-invalid")}
document.addEventListener("focusout",e=>{const z=e.target;if(!z.dataset||z.dataset.date===undefined||z.value===z.dataset.txt)return;
  try{ecrireDate(z,lisDate(z.value))}catch(t){z.setAttribute("aria-invalid",true);dire(String(t))}});

/* ---- Petit calendrier : année, puis mois, puis jour ---- */
const CAL={};
function dessCal(id){
  const c=CAL[id],z=$("#"+id+"c"),[a,m,j]=c.iso.split("-").map(Number),n=new Date(),A=n.getFullYear(),b=(k,t,o)=>`<button type="button" data-cx="${k}" ${o?.on?'class="on"':""} ${o?.no?"disabled":""}>${t}</button>`;let ti,g,cl;
  if(c.e==="a"){ti=`<b dir="ltr">${c.d} – ${c.d+9}</b>`;cl=5;g=[...Array(10)].map((_,i)=>b("a"+(c.d+i),c.d+i,{on:c.d+i===a,no:c.d+i>A})).join("")}
  else if(c.e==="m"){ti=b("ea",a);cl=3;g=MOIS.map((t,i)=>b("m"+(i+1),t,{on:i+1===m,no:a===A&&i>n.getMonth()})).join("")}
  else{ti=b("em",MOIS[m-1]+" "+a);cl=7;const d=(new Date(a,m-1,1).getDay()+6)%7,q=new Date(a,m,0).getDate();
    g=[...Array(7)].map((_,i)=>`<i>${new Date(2024,0,1+i).toLocaleDateString(LOC,{weekday:"narrow"})}</i>`).join("")+"<i></i>".repeat(d)+[...Array(q)].map((_,i)=>b("j"+(i+1),i+1,{on:i+1===j,no:new Date(a,m-1,i+1)>n})).join("")}
  const r=document.documentElement.dir==="rtl",fl=(k,s)=>`<button type="button" class="fv" data-cx="${k}" aria-label="${k==="-"?"Précédent":"Suivant"}">${r?(s==="‹"?"›":"‹"):s}</button>`;
  z.innerHTML=`<div class="ch2">${fl("-","‹")}<span class="tx">${ti}</span>${fl("+","›")}</div><div class="cg" style="--k:${cl}">${g}</div><p class="ch3">${c.iso?'<button type="button" data-cx="x">Effacer</button>':"<span></span>"}<button type="button" data-cx="ok">Fermer</button></p>`;
}
document.addEventListener("click",e=>{
  const o=e.target.closest("[data-cal]");
  if(o){const id=o.dataset.cal,z=$("#"+id+"c");z.hidden=!z.hidden;o.setAttribute("aria-expanded",!z.hidden);if(z.hidden)return;let iso="";try{iso=lireDate(id)}catch{}
    const a=+iso.slice(0,4)||0,q=foyer&&P.get(foyer),v=a||(+an(q?.b,q?.bb)||1980);CAL[id]={iso,e:iso.length>7?"j":a?"m":"a",d:Math.floor(v/10)*10};dessCal(id);z.scrollIntoView({block:"nearest"});return}
  const b=e.target.closest("[data-cx]");if(!b)return;
  const z=b.closest(".cal"),id=z.id.slice(0,-1),c=CAL[id],k=b.dataset.cx,p2=n=>String(n).padStart(2,"0"),ferme=()=>{z.hidden=true;document.querySelector(`[data-cal="${id}"]`).setAttribute("aria-expanded",false)};
  let[a,m]=c.iso.split("-").map(Number);const A=new Date().getFullYear();
  if(k==="ok")return ferme();
  if(k==="x"){c.iso="";c.e="a"}
  else if(k==="-"||k==="+"){const s=k==="+"?1:-1;
    if(c.e==="a")c.d=Math.max(1500,Math.min(Math.floor(A/10)*10,c.d+10*s));
    else if(c.e==="m")c.iso=String(Math.min(A,a+s));
    else{m+=s;if(m<1){m=12;a--}if(m>12){m=1;a++}if(new Date(a,m-1,1)<=new Date())c.iso=a+"-"+p2(m)}}
  else if(k==="ea"){c.e="a";c.d=Math.floor(a/10)*10}
  else if(k==="em")c.e="m";
  else if(k[0]==="a"){c.iso=k.slice(1);c.e="m"}
  else if(k[0]==="m"){c.iso=a+"-"+p2(k.slice(1));c.e="j"}
  else if(k[0]==="j"){c.iso=a+"-"+p2(m)+"-"+p2(k.slice(1));ecrireDate($("#"+id+"t"),c.iso);return ferme()}
  ecrireDate($("#"+id+"t"),c.iso);dessCal(id)});

/* ---- Âge, affiché dans la fiche ouverte ---- */
function ageDe(p){
  if(p.k)return"";const n=new Date(),b=p.b||an(p.bb),f=p.m?p.d||an(p.db):[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0")].join("-");if(!b||!f)return"";
  const[a,m,j]=b.split("-").map(Number),[A,M,J]=f.split("-").map(Number);let q=A-a,sur=!!(m&&M&&(m!==M||j&&J));
  if(sur&&(M<m||M===m&&J<j))q--;if(q<0||!p.m&&q>115)return"";
  const t=q<1?"moins d'un an":q+(q>1?" ans":" an");
  return q<1?t:sur?(p.m?"à ":"")+t:(p.m?"vers ":"≈ ")+t;
}
/* ---- Allah yarhamou / yarhamha : petite bulle en image ---- */
const duaImg=(p,c="dua")=>dua(p)?`<img class="${c}" src="icones/dua-${p.s==="F"?"f":"m"}.svg" alt="${p.s==="F"?"رحمها الله":"رحمه الله"}">`:"";

/* ---- Double clic sur une fiche : son arbre à lui ---- (la carte peut bouger au 1er clic, on se fie donc à l'endroit et au temps) */
let dcl=null;
document.addEventListener("click",e=>{
  if(!D||vue!=="arbre"||bouge)return;const t=Date.now(),d=dcl;dcl=null;
  if(d&&t-d.t<600&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<(e.pointerType==="mouse"?12:45)&&e.target.closest("#app")){e.stopPropagation();e.preventDefault();sonArbre(d.id);return}
  const b=e.target.closest(".c,.tc,.tn");if(!b||e.target.closest("#fiche"))return;const id=b.dataset.c||b.dataset.ta||b.dataset.tg;
  if(id)dcl={id,t,x:e.clientX,y:e.clientY}},true);
function sonArbre(x){
  if(!P.has(x))return;edite=false;if(telActif())changerMode("arbre");
  seuleFratrie=false;noter("arbre",x);centrerSur(x);calcul();dessiner();vFiche();amener(x,true);dire("Arbre de "+prenom(P.get(x)));
}

/* ---- Clavier du téléphone ---- la page se réduit à la partie visible, pour que les boutons du haut ne sortent jamais de l'écran */
{const vv=window.visualViewport;let pose=false;if(vv){const maj=()=>{const o=DEBOUT.matches&&vv.scale<1.05&&innerHeight-vv.height>120&&/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||""),B=document.body;
  if(!o&&!pose)return;pose=o;B.classList.toggle("clavier",o);B.style.height=o?vv.height+"px":"";B.style.position=o?"relative":"";B.style.top=o?vv.offsetTop+"px":"";
  if(o){const a=document.activeElement;if(a.closest("#fiche.edit"))a.scrollIntoView({block:"nearest"})}};vv.addEventListener("resize",maj);vv.addEventListener("scroll",maj)}}
