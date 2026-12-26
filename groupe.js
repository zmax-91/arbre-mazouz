// Lot 10 : inviter plusieurs personnes. Un lien personnel chacun, un envoi WhatsApp chacun
// Les liens préparés restent dans cet onglet jusqu'à « Terminé », car le téléphone peut recharger la page au retour de WhatsApp
const CLE_ENVOI="arbre_envoi";let envoi=null;
function envoiEnCours(){if(!envoi)try{envoi=JSON.parse(sessionStorage.getItem(CLE_ENVOI))}catch{}return envoi?.l?.length?envoi:null}
const garderEnvoi=()=>{try{envoi?sessionStorage.setItem(CLE_ENVOI,JSON.stringify(envoi)):sessionStorage.removeItem(CLE_ENVOI)}catch{}};
async function inviterGroupe(){
  let deja;try{deja=new Set((await rpc("arbre_invitations",{})).map(i=>i.personne))}catch(e){erreur(e);return}
  const ok=x=>{const p=P.get(x);return p&&x!==D.moi&&!p.m&&!p.k&&!mineur(p)},choisis=new Set(),vus=new Set(),moi=D.moi,par=parents(moi);
  const G=[["Frères et sœurs",fratrie(moi)],["Parents",par],["Enfants",enfantsDe(moi)],["Oncles et tantes",par.flatMap(fratrie)],["Cousins",par.flatMap(fratrie).flatMap(enfantsDe)],["Neveux et nièces",fratrie(moi).flatMap(enfantsDe)]].map(([t,l])=>[t,uniq(l).filter(x=>ok(x)&&!deja.has(x))]).filter(g=>g[1].length);
  const d=boite();d.innerHTML=`<div class="vt"><b>Inviter plusieurs personnes</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><div id="gr">
  <p style="margin:0">Ajoute un groupe, puis décoche ou cherche d'autres personnes.</p><div class="acts" style="margin:8px 0 12px">${G.map(([t,l],i)=>`<button class="btn g" data-gg="${i}"><span>${t}</span> (${l.length})</button>`).join("")}</div>
  <input class="inp" id="gq" type="search" autocomplete="off" placeholder="Chercher une personne"><div id="gz" class="liste"></div><div id="gl"></div>
  <p class="mute">Les moins de 18 ans et les personnes décédées ne sont pas proposés. Les personnes déjà invitées ne sont pas ajoutées par les groupes.</p>${choixInvitation()}
  <div class="acts" style="margin-top:16px"><button class="btn" id="gc" disabled>Créer les liens</button><button class="btn g" data-fx>Annuler</button></div></div>`;
  const langue=suivreLangue(d),liste=()=>{choisis.forEach(x=>vus.add(x));$("#gl").innerHTML=[...vus].map(x=>`<label class="coche"><input type="checkbox" data-gx="${esc(x)}" ${choisis.has(x)?"checked":""}> <span><span class="tx">${esc(nom(P.get(x)))}</span>${deja.has(x)?' <small class="mute">déjà invité(e)</small>':""}</span></label>`).join("");compte()},compte=()=>{$("#gc").disabled=!choisis.size;$("#gc").textContent=choisis.size?`Créer ${choisis.size} liens`:"Créer les liens"};
  $("#gr").addEventListener("click",e=>{const g=e.target.closest("[data-gg]"),a=e.target.closest("[data-ga]");if(g){G[+g.dataset.gg][1].forEach(x=>choisis.add(x));liste()}if(a){choisis.add(a.dataset.ga);$("#gq").value="";$("#gz").innerHTML="";liste()}});
  $("#gl").onchange=e=>{choisis[e.target.checked?"add":"delete"](e.target.dataset.gx);compte()};
  $("#gq").oninput=e=>{$("#gz").innerHTML=chercher(e.target.value).filter(p=>ok(p.id)&&!choisis.has(p.id)).slice(0,5).map(p=>`<button class="p" data-ga="${esc(p.id)}"><b>${esc(nom(p))}</b><small>${esc(filiation(p.id))}</small></button>`).join("")};
  $("#gc").onclick=async()=>{
    const n=d.querySelector("[name=nv]:checked")?.value,l=langue(),t=[...choisis];$("#gr").querySelectorAll("button,input").forEach(z=>z.disabled=true);
    envoi={g:l,l:[]};let faute=null;
    for(const x of t){try{const c=await rpc("arbre_inviter",{p_personne:x,...(n?{p_niveau:n}:{})});envoi.l.push({x,c,ok:0});garderEnvoi();if($("#gc"))$("#gc").textContent=`${envoi.l.length} / ${t.length}`}catch(e){faute=e;break}}
    if(envoi.l.length)envoiGroupe();else{envoi=null;fermerVis()}if(faute)erreur(faute)};
}
function envoiGroupe(){
  const e=envoiEnCours();if(!e)return;const d=boite(),txt=i=>MESSAGE[e.g](prenom(P.get(i.x)||{}),location.origin+location.pathname+"?l="+e.g+"#"+i.c);
  d.innerHTML=`<div class="vt"><b>Envoyer les invitations</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><p>Un lien par personne : vérifie bien le contact avant d'envoyer.</p><div id="ge" class="liste"></div><p class="mute">Garde cet onglet ouvert : ces liens ne s'afficheront plus après « Terminé ».</p><div class="acts"><button class="btn g" id="gt">Terminé</button></div>`;
  const dess=()=>{$("#ge").innerHTML=e.l.map((i,k)=>`<div class="bloc gr2" style="margin:0"><span>${i.ok?'<b style="color:#0B7A4B" aria-hidden="true">✓</b> ':""}<span class="tx">${esc(nom(P.get(i.x)||{}))}</span></span><span class="acts" style="margin:0"><a class="btn ${i.ok?"g":"wa"}" data-ge="${k}" href="https://wa.me/?text=${esc(encodeURIComponent(txt(i)))}" target="_blank" rel="noopener noreferrer">${i.ok?"Renvoyer":"WhatsApp"}</a><button class="btn g" data-gk="${k}">Copier</button></span></div>`).join("")};dess();
  $("#ge").onclick=z=>{const a=z.target.closest("[data-ge]"),c=z.target.closest("[data-gk]"),i=e.l[+(a||c)?.dataset[a?"ge":"gk"]];if(!i)return;
    const fait=()=>{i.ok=1;garderEnvoi();if($("#ge"))dess()};if(a)setTimeout(fait,300);else navigator.clipboard.writeText(txt(i)).then(()=>{dire("Message copié");fait()}).catch(()=>dire("Copie impossible sur cet appareil"))};
  $("#gt").onclick=z=>{if(e.l.some(i=>!i.ok)&&!z.target.dataset.ok){z.target.dataset.ok=1;z.target.textContent="Certains liens ne sont pas envoyés : terminer quand même ?";return}envoi=null;garderEnvoi();fermerVis();if(vue==="invitations")vInvitations()};
}
