// Lot 15 : appui long sur une fiche, aperçu « ce que voit un invité », branches en plus
const ICPLUS={micro:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',notice:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 16.800v.1"/>'};
ICPLUS.modifier='<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>';ICPLUS.ajout='<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4 3-7 7-7M18 13v8M14 17h8"/>';ICPLUS.photos='<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/>';ICPLUS.fiche='<rect x="4" y="3" width="16" height="18" rx="2.5"/><circle cx="12" cy="9" r="2.5"/><path d="M8 16.5c.5-2 2-3 4-3s3.500 1 4 3"/>';ICPLUS.inviter='<path d="M21 4 3 11l7 3 3 7z"/><path d="m21 4-11 10"/>';ICPLUS.oeil='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
ICPLUS.homme='<circle cx="12" cy="7" r="4"/><path d="M5 21v-2c0-3 3-5 7-5s7 2 7 5v2"/>';ICPLUS.femme='<path d="M7.500 12V8a4.500 4.500 0 0 1 9 0v4"/><circle cx="12" cy="8" r="3"/><path d="M5 21v-1.500c0-3 3-5 7-5s7 2 7 5V21"/>';ICPLUS.couple='<path d="M12 20S4 14.500 4 9a4.200 4.200 0 0 1 8-1.800A4.200 4.200 0 0 1 20 9c0 5.500-8 11-8 11z"/>';ICPLUS.enfant='<circle cx="12" cy="9" r="3"/><path d="M7 21v-2c0-2.500 2-4 5-4s5 1.500 5 4v2"/>';ICPLUS.fratrie='<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.500 20c0-3.500 2-6 5.500-6 1.600 0 3 .5 4 1.500 1-1 2.400-1.500 4-1.500 3.500 0 5.500 2.500 5.500 6"/>';
// Gros bouton carré, facile à toucher
const carre=(attr,i,t,k="")=>`<button type="button" class="cb ${k}" ${attr}>${ic(i)}<span>${t}</span></button>`;
const sansNom=p=>!p.p||p.p==="?";

/* ---- Appui long (ou clic droit) sur une fiche : le menu direct ---- */
let lg=null,avale=0;
const carteDe=e=>{const b=e.target.closest?.(".c,.tc,.tn");return D&&vue==="arbre"&&b&&!b.closest("#fiche")?b.dataset.c||b.dataset.ta||b.dataset.tg:null};
document.addEventListener("pointerdown",e=>{clearTimeout(lg?.t);lg=null;const x=carteDe(e);if(!x||e.button||!e.isPrimary)return;
  lg={x:e.clientX,y:e.clientY,t:setTimeout(()=>{lg=null;ouvrirMenu(x)},480)}},true);
document.addEventListener("pointermove",e=>{if(lg&&Math.hypot(e.clientX-lg.x,e.clientY-lg.y)>10){clearTimeout(lg.t);lg=null}},true);
for(const n of["pointerup","pointercancel","scroll"])document.addEventListener(n,()=>{clearTimeout(lg?.t);lg=null;if(avale===1/0)avale=Date.now()+350},true);
document.addEventListener("contextmenu",e=>{const x=carteDe(e);if(x||avale){e.preventDefault();if(x&&!$("#vis[open]")&&e.pointerType==="mouse"){menuFiche(x)}}},true);
// Le doigt encore posé ne doit pas toucher un bouton du menu quand il se lève
document.addEventListener("click",e=>{if(avale&&Date.now()<avale){avale=0;e.stopPropagation();e.preventDefault()}else avale=0},true);
function ouvrirMenu(x){avale=1/0;dcl=null;navigator.vibrate?.(25);menuFiche(x)}
function menuFiche(x){
  const p=P.get(x);if(!p)return;const adm=D.role==="admin",m=peutModifier(x),d=boite();
  const tete=`<div class="vt"><b class="tx">${esc(nom(p))}</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div>`;
  if(AP){const mis=AP.br.has(x),n=sousDe(x).length;d.innerHTML=tete+`<p>${m?"Cet invité peut corriger cette fiche.":"Cet invité voit cette fiche, sans pouvoir la corriger."}</p><div class="cbs">${carre('data-mf="voir"',"fiche","Voir la fiche")}${AP.vo!=="arbre"||AP.nv!=="arbre"?carre('data-mf="br"',mis?"corbeille":"ajout",mis?"Retirer cette branche":"Ajouter cette branche",mis?"":"on"):""}</div>${AP.vo!=="arbre"||AP.nv!=="arbre"?`<p class="mute"><span>Une branche : la personne, ses descendants et leurs conjoints.</span> <span>${n} fiche${n>1?"s":""}</span></p>`:""}`}
  else d.innerHTML=tete+`<div class="cbs">${carre('data-mf="voir"',"fiche","Voir la fiche")}${m?carre('data-mf="modifier"',"modifier","Modifier","on")+carre('data-mf="ajout"',"ajout","Ajouter"):""}${p.fn||m?carre('data-mf="album"',"photos","Photos"):""}${adm&&!p.m&&x!==D.moi?carre('data-mf="inviter"',"inviter","Inviter"):""}${carre('data-mf="arbre"',"arbre","Son arbre")}</div>`;
  d.querySelectorAll("[data-mf]").forEach(b=>b.onclick=()=>{const k=b.dataset.mf;fermerVis();
    if(k==="arbre")return sonArbre(x);if(k==="inviter")return inviter(x);
    if(k==="br"){AP.br.has(x)?AP.br.delete(x):AP.br.add(x);return chargerApercu()}
    if(telActif())telAller(x,true);else choisir(x);ficheOuverte=true;edite=k==="voir"?false:k==="modifier"?true:k;relation=null;vFiche()});
}

/* ---- Mini-branches ---- */
const sousDe=x=>{const s=new Set(),q=[x];while(q.length){const y=q.pop();if(s.has(y)||!P.has(y))continue;s.add(y);q.push(...enfantsDe(y))}for(const y of[...s])conjointsDe(y).forEach(e=>s.add(e[1]));return[...s]};
// Cases à cocher, rangées par lien avec l'invité
function champBranches(z,x,br,maj,deja=new Set()){
  const par=parents(x),conj=conjointsDe(x).map(e=>e[1]),gp=par.flatMap(parents),vus=new Set(),moi=new Set([x]);
  const G=[["Frères et sœurs",fratrie(x)],["Oncles et tantes",par.flatMap(fratrie)],["Grands-oncles et grands-tantes",gp.flatMap(fratrie)],["Belle-famille",conj.flatMap(y=>[...parents(y),...fratrie(y),...parents(y).flatMap(fratrie)])],["Belles-familles des frères et sœurs",fratrie(x).flatMap(y=>conjointsDe(y).flatMap(e=>parents(e[1])))]].map(([t,l])=>[t,l.filter(y=>br.has(y)||!sousDe(y).every(z=>deja.has(z)))]);
  const autres=[...br].filter(y=>P.has(y)&&!G.some(g=>g[1].includes(y)));if(autres.length)G.push(["Autres branches",autres]);
  const lig=y=>`<label class="coche"><input type="checkbox" data-bx="${esc(y)}" ${br.has(y)?"checked":""}> <span><span class="tx">${esc(nom(P.get(y)))}</span> <small class="mute">${sousDe(y).length} fiches</small></span></label>`;
  z.innerHTML=G.map(([t,l])=>{l=uniq(l).filter(y=>!vus.has(y)&&!moi.has(y)&&(vus.add(y),1));return l.length?`<p class="bt">${t}</p><div class="bg">${l.map(lig).join("")}</div>`:""}).join("")+`<p class="bt">Une autre personne</p><input class="inp" type="search" autocomplete="off" placeholder="Chercher une personne" aria-label="Chercher une personne"><div class="liste bq"></div>`;
  z.onchange=e=>{const b=e.target.dataset.bx;if(b){br[e.target.checked?"add":"delete"](b);maj?.()}};
  z.querySelector(".inp").oninput=e=>{z.querySelector(".bq").innerHTML=chercher(e.target.value).filter(p=>!br.has(p.id)).slice(0,5).map(p=>`<button type="button" class="p" data-ba="${esc(p.id)}"><b>${esc(nom(p))}</b><small>${esc(filiation(p.id))}</small></button>`).join("")};
  z.querySelector(".bq").onclick=e=>{const b=e.target.closest("[data-ba]");if(b){br.add(b.dataset.ba);maj?.();champBranches(z,x,br,maj,deja)}};
}
const nbBr=n=>n?`${n} branche${n>1?"s":""} en plus`:"Ajouter des branches";
// La liste se prépare avec mon arbre complet, puis l'aperçu est rechargé à la fermeture
function choisirBranches(){const{x,br}=AP,s=new Set(br),deja=new Set(P.keys());D=AP.D;indexer();
  const d=boite();d.innerHTML=`<div class="vt"><b>Branches en plus</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><p>Coche les branches à montrer aussi à <b class="tx">${esc(prenom(P.get(x)))}</b>. Une branche : la personne, ses descendants et leurs conjoints. Il ou elle pourra aussi les corriger.</p><div id="bz"></div><div class="acts" style="position:sticky;bottom:-12px;background:var(--card);padding:8px 0"><button class="btn" id="bk">Valider</button></div>`;
  champBranches($("#bz"),x,s,null,deja);$("#bk").onclick=()=>{AP.br=s;fermerVis()};d.addEventListener("close",()=>{if(AP)chargerApercu()},{once:true})}

/* ---- Aperçu : l'arbre tel que l'invité le voit. Rien ne peut être enregistré ---- */
let AP=null; // {x, nv corrige, vo voit, br, id : invitation existante, D : mes vraies données, retour}
const LISIBLE=["arbre_photos","arbre_apercu","arbre_niveau"];
async function apercu(x,nv,br,id,vo="famille",i){
  if(AP)return;fermerVis();nv=nv==="proches"?nv:"arbre";AP={x,nv,vo,br:new Set(br||[]),id,D,retour:{vue,foyer}};AP.av=id?[i.niveau==="proches"?"proches":"arbre",i.voit,[...(i.branches||[])].sort().join()].join("|"):"";
  if(!await chargerApercu(true)){AP=null}
}
async function chargerApercu(debut){
  try{D=await rpc("arbre_apercu",{p_personne:AP.x,p_niveau:AP.nv,p_branches:[...AP.br],p_voit:AP.vo})}catch(e){erreur(e);return false}
  indexer();edite=false;document.body.classList.add("apercu");
  if(debut){seuleFratrie=false;caches.clear();vue="arbre";membresDe(AP.x);centrerSur(AP.x);dessin=null;ficheOuverte=false}
  onglets();rendre();barreApercu();return true;
}
function barreApercu(){
  let z=$("#ap");if(!z){z=document.createElement("div");z.id="ap";document.body.append(z)}
  const pr=(D.proches||[]).length,ma=[...P.values()].filter(p=>p.k).length,ch=[AP.nv,AP.vo,[...AP.br].sort().join()].join("|")!==AP.av;
  z.innerHTML=`<div class="a1"><b><span>Aperçu pour</span> <span class="tx">${esc(prenom(P.get(AP.x)))}</span></b><button class="btn g" data-ap="fin">Quitter</button></div>
  <p><span>Voit ${P.size} fiches</span> · <b>peut en corriger ${pr}</b> · <span>dates et photos cachées : ${ma} enfants</span></p>
  <div class="a2"><b>Voit :</b>${Object.entries({famille:"Sa famille",branche:"Sa branche",arbre:"Tout l'arbre"}).map(([k,t])=>`<button class="btn ${AP.vo===k?"":"g"}" data-ap="vo-${k}" aria-pressed="${AP.vo===k}">${t}</button>`).join("")}${AP.vo==="arbre"&&AP.nv==="arbre"?"":`<button class="btn g" data-ap="br">${nbBr(AP.br.size)}</button>`}</div><div class="a2"><b>Corrige :</b>${Object.entries({proches:"Famille proche",arbre:"Tout ce qu'il voit"}).map(([k,t])=>`<button class="btn ${AP.nv===k?"":"g"}" data-ap="nv-${k}" aria-pressed="${AP.nv===k}">${t}</button>`).join("")}${AP.id?ch?'<button class="btn ok" data-ap="garder">Enregistrer ces droits</button>':"":'<button class="btn ok" data-ap="inviter">Inviter avec ces droits</button>'}</div>
  <p class="mute">Fiches pâles : il ou elle les voit, sans pouvoir les corriger.</p>`;
  let s=$("#aps");if(!s){s=document.createElement("style");s.id="aps";document.head.append(s)}
  s.textContent=(D.proches||[]).length===P.size?"":`.apercu :is(.c,.tc,.tn){opacity:.45}.apercu :is(${(D.proches||[]).map(y=>{const q=CSS.escape(y);return`[data-c="${q}"],[data-ta="${q}"],[data-tg="${q}"]`}).join()||"x"}){opacity:1}`;
  document.body.style.setProperty("--ap",z.offsetHeight+"px");if(dessin&&!telActif())amener(foyer,true);
}
function quitterApercu(){
  const r=AP.retour;D=AP.D;AP=null;document.body.classList.remove("apercu");$("#ap")?.remove();$("#aps")?.remove();
  indexer();edite=false;seuleFratrie=false;caches.clear();vue=r.vue;membresDe(D.moi);centrerSur(P.has(r.foyer)?r.foyer:D.moi);dessin=null;ficheOuverte=false;onglets();rendre();
}
document.addEventListener("click",async e=>{
  if(!AP)return;const v=e.target.closest("[data-v],#menu [data-o],#nav [data-o]");
  if(v&&!["arbre","cherche"].includes(v.dataset.v)&&!["moi","menu"].includes(v.dataset.o)){e.stopPropagation();e.preventDefault();dire("Pas disponible dans l'aperçu");return}
  const b=e.target.closest("[data-ap]");if(!b)return;e.stopPropagation();const k=b.dataset.ap;
  if(k==="fin")quitterApercu();
  else if(k==="br")choisirBranches();
  else if(k==="inviter"){const{x,nv,br,vo}=AP;quitterApercu();inviter(x,nv,br,vo)}
  else if(k==="garder"){b.disabled=true;try{await rpc("arbre_niveau",{p_id:AP.id,p_niveau:AP.nv,p_branches:[...AP.br],p_voit:AP.vo});quitterApercu();if(vue==="invitations")vInvitations();dire("Droits modifiés")}catch(z){b.disabled=false;erreur(z)}}
  else{const[a,c]=k.split("-");AP[a]=c;chargerApercu()}
},true);
