// Lot 9 : inviter par WhatsApp, niveaux de droits, validation par personne, notifications
const NIVEAUX={proches:["Sa famille proche","Parents, enfants, conjoint, frères et sœurs, grands-parents"],branche:["Toute sa branche","Ses ancêtres, leurs descendants et les conjoints"],arbre:["Tout l'arbre","Il ou elle peut proposer partout"]};
const choixNiveau=(v,id)=>`<select class="inp" data-niv="${id}" aria-label="Droits" style="margin:6px 0 0">${Object.entries(NIVEAUX).map(([k,t])=>`<option value="${k}" ${k===v?"selected":""}>${t[0]}</option>`).join("")}</select>`;

/* ---- Inviter ---- */
const MESSAGE={
  fr:(p,l)=>`Bonjour ${p}, voici ton accès à l'arbre de la famille.\n\nTu peux compléter ou corriger ta fiche et celles de tes proches : prénoms et deuxièmes prénoms, noms de jeune fille, dates et lieux de naissance, métier, ville. Tu peux aussi ajouter des personnes qui manquent, des photos et des souvenirs.\n\nMême une petite information nous aide. Tout est vérifié avant d'être publié.\n\n${l}\n\nCe lien est personnel, ne le transmets pas.`,
  ar:(p,l)=>`السلام عليكم ${p}، هذا رابط دخولك إلى شجرة العائلة.\n\nيمكنك إكمال أو تصحيح بطاقتك وبطاقات أقاربك: الأسماء الشخصية والأسماء الثانية، أسماء العائلة قبل الزواج، تواريخ وأماكن الميلاد، المهنة، المدينة. ويمكنك أيضا إضافة أشخاص ناقصين وصور وذكريات.\n\nحتى المعلومة الصغيرة تساعدنا. كل شيء يُراجع قبل نشره.\n\n${l}\n\nهذا الرابط شخصي، فلا ترسله لأحد.`,
  nl:(p,l)=>`Hallo ${p}, dit is je toegang tot de familiestamboom.\n\nJe kunt je eigen kaart en die van je naaste familie aanvullen of verbeteren: voornamen en tweede voornamen, meisjesnamen, geboortedata en geboorteplaatsen, beroep, woonplaats. Je kunt ook ontbrekende personen, foto's en herinneringen toevoegen.\n\nZelfs een klein beetje informatie helpt ons. Alles wordt gecontroleerd voordat het verschijnt.\n\n${l}\n\nDeze link is persoonlijk, stuur hem niet door.`};
const message=(l,p,u)=>sansNom(p)?MESSAGE[l]("",u).replace(/^(\S+(?: \S+)?) ([,،])/,"$1$2"):MESSAGE[l](prenom(p),u); // prénom pas encore connu : « Bonjour, »
const choixInvitation=()=>{const lg=LG||"fr";return`${D.lot9?`<p class="bloc" style="margin:0 0 10px"><b>Ce qu'il ou elle voit :</b> <span>tout l'arbre, avec les noms, dates et photos. Seules les dates et photos des moins de 18 ans sont cachées, sauf dans sa famille proche.</span></p><p style="margin:0"><b>Que peut-il ou elle corriger ?</b></p><div class="rad">${Object.entries(NIVEAUX).map(([k,t],i)=>`<label><input type="radio" name="nv" value="${k}" ${i?"":"checked"}><b>${t[0]}</b><small>${t[1]}</small></label>`).join("")}</div><p class="mute">Rien n'est publié sans ta validation.</p>`:""}
  <p style="margin:0"><b>Langue du message</b></p><div class="acts" style="margin-top:8px">${["fr","nl","ar"].map(k=>`<button class="btn g" data-ml="${k}" aria-pressed="${k===lg}">${drap(k)}<span lang="${k}">${LANGUES[k]}</span></button>`).join("")}</div>`};
function suivreLangue(d){let l=LG||"fr";const maj=()=>d.querySelectorAll("[data-ml]").forEach(b=>{const o=b.dataset.ml===l;b.classList.toggle("g",!o);b.setAttribute("aria-pressed",o)});maj();d.querySelectorAll("[data-ml]").forEach(b=>b.onclick=()=>{l=b.dataset.ml;maj()});return()=>l}
function inviter(x,nv,br0){
  let br=new Set(br0||[]);
  const p=P.get(x),d=boite();
  d.innerHTML=`<div class="vt"><b>Inviter ${esc(nom(p))}</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><div id="iv">
  ${choixInvitation()}
  ${D.lot15?`<div class="acts" style="margin-top:12px"><button class="btn g" id="iva">Voir l'aperçu et choisir des branches</button>${br.size?`<span class="mute">${nbBr(br.size)}</span>`:""}</div>`:""}
  <div class="acts" style="margin-top:16px"><button class="btn" id="ivc">Créer le lien</button><button class="btn g" data-fx>Annuler</button></div></div>`;
  const langue=suivreLangue(d),niv=()=>d.querySelector("[name=nv]:checked")?.value;if(nv)d.querySelector(`[name=nv][value=${nv}]`).checked=true;
  if($("#iva"))$("#iva").onclick=()=>apercu(x,niv(),br);
  $("#ivc").onclick=async e=>{e.target.disabled=true;
    try{const n=d.querySelector("[name=nv]:checked")?.value,c=await rpc("arbre_inviter",{p_personne:x,...(n?{p_niveau:n}:{}),...(br.size?{p_branches:[...br]}:{})}),l=langue(),u=location.origin+location.pathname+"?l="+l+"#"+c,t=message(l,p,u);
      if(!$("#iv"))return;
      $("#iv").innerHTML=`<p style="margin:0 0 6px"><span>Message prêt</span>${n?` · <b>${NIVEAUX[n][0]}</b>`:""}</p><div class="bloc tx" lang="${l}" dir="${l==="ar"?"rtl":"ltr"}">${esc(t)}</div><div class="acts"><a class="btn wa" href="https://wa.me/?text=${esc(encodeURIComponent(t))}" target="_blank" rel="noopener noreferrer">Envoyer par WhatsApp</a>${navigator.share?'<button class="btn g" id="ivp">Autre moyen</button>':""}<button class="btn g" id="ivk">Copier</button></div><p class="mute">WhatsApp s'ouvre : choisis le contact, puis envoie. Ce lien ne s'affichera plus ensuite. Tu peux le retirer dans Invitations.</p>`;
      if($("#ivp"))$("#ivp").onclick=()=>navigator.share({text:t}).catch(()=>{});
      $("#ivk").onclick=()=>navigator.clipboard.writeText(t).then(()=>dire("Message copié")).catch(()=>dire("Copie impossible : sélectionne le message"))}
    catch(z){e.target.disabled=false;if(z.message==="refus")fermerVis();erreur(z)}};
}

/* ---- Valider ---- */
let aValider=[];
async function vValider(){
  const adm=D.role==="admin";page(`<h1>${adm?"À valider":"Mes corrections"}</h1>${adm&&D.lot9||D.lot13?'<div class="bloc" id="nt"></div>':""}<div id="res" class="liste" style="margin-top:12px"><p>Chargement…</p></div>`);if(adm&&D.lot9||D.lot13)blocNotif();
  try{
    const l=await rpc("arbre_propositions",{});if(vue!=="valider")return;
    const nm=x=>P.has(x)?nom(P.get(x)):"?",une=i=>{
      const li=i.type&&i.type!=="fiche"?texteDemande(i):Object.keys(i.champs).filter(k=>CH[k]).map(k=>{const a=val(k,i.avant),z=val(k,i.champs);return`<p><span>${CH[k]} :</span> ${a===z?`<b>${esc(z)}</b> <span class="mute">(déjà à jour)</span>`:`<s>${esc(a)}</s> → <b>${esc(z)}</b>`}</p>`}).join("")+Object.keys(i.champs.unions||{}).map(f=>`<p>Union avec ${esc(nm(FA.get(f)?.P.find(y=>y!==i.personne)))} : <s>${STATUT[i.avant?.unions?.[f]]||"non précisé"}</s> → <b>${STATUT[i.champs.unions[f]]||"non précisé"}</b></p>`).join("");
      const b=(a,t,g)=>`<button class="btn ${g}" data-t="${a}" data-i="${Number(i.id)}">${t}</button>`;
      return`<div class="bloc"><b>${esc(P.has(i.personne)?nm(i.personne):i.nom||"?")}</b><p class="mute">Par ${esc(nm(i.auteur))}, le ${new Date(i.cree_le).toLocaleDateString(LOC)}${i.statut!=="attente"?" · "+{acceptee:"publiée",refusee:"refusée",annulee:"annulée"}[i.statut]:""}</p>${li}${i.motif?`<p class="res bloc"><span>Réponse :</span> <span class="tx">${esc(i.motif)}</span></p>`:""}<div class="acts">${adm&&i.statut==="attente"?b("accepter","Accepter","")+b("refuser","Refuser","g"):adm&&i.statut==="acceptee"?b("annuler","Revenir en arrière","g"):""}${P.has(i.personne)?`<button class="btn g" data-p="${esc(i.personne)}">Voir la fiche</button>`:""}</div></div>`};
    const at=l.filter(i=>i.statut==="attente"),hi=l.filter(i=>i.statut!=="attente"),g=new Map();aValider=at;
    at.forEach(i=>{if(!g.has(i.auteur))g.set(i.auteur,[]);g.get(i.auteur).push(i)});
    const groupes=[...g].map(([a,q])=>`<div class="gr2"><h2><span class="tx">${esc(nm(a))}</span> · <span>${q.length} à valider</span></h2>${q.length>1?`<button class="btn" data-lot="${esc(a)}">Tout accepter</button>`:""}</div>`+q.map(une).join("")).join("");
    $("#res").innerHTML=(at.length?adm?groupes:at.map(une).join(""):`<p>${adm?"Aucune correction à valider.":"Aucune correction en attente."}</p>`)+(hi.length?`<details class="hist" ${histOuvert()?"open":""}><summary><span>Historique</span><small>${hi.length}</small></summary><div class="liste">${hi.map(une).join("")}</div></details>`:"");
    const h=$(".hist");if(h)h.ontoggle=()=>histOuvert(h.open);
    if(!adm&&D.reponses){D.reponses=null;onglets()}
  }catch(e){erreur(e)}
}
// L'historique reste replié, sauf si on l'a laissé ouvert
const histOuvert=v=>{try{if(v!==undefined)localStorage.setItem("arbre_hist",v?"1":"0");return localStorage.getItem("arbre_hist")==="1"}catch{return false}};
const reponses=()=>D.reponses?D.reponses.ok+D.reponses.non:0;
function direReponses(){if(D&&D.role!=="admin"&&reponses())dire(D.reponses.non?"Tu as une réponse à tes corrections : regarde dans Corrections":"Tes corrections sont publiées. Merci !")}
async function traiter(b){
  const d=b.dataset,z=b.closest(".bloc");
  if(d.t==="refuser"&&D.lot9&&!d.ok){z.querySelector(".acts").innerHTML=`<label for="mo${Number(d.i)}" style="flex-basis:100%">Un petit mot pour expliquer (facultatif)</label><input class="inp" id="mo${Number(d.i)}" maxlength="300" autocomplete="off" style="margin:0"><button class="btn" data-t="refuser" data-ok="1" data-i="${Number(d.i)}">Confirmer le refus</button><button class="btn g" data-v="valider">Annuler</button>`;z.querySelector(".inp").focus();return}
  b.disabled=true;const mot=d.ok?z.querySelector(".inp")?.value.trim():"";
  try{await rpc("arbre_traiter",{p_id:+d.i,p_action:d.t,...(mot?{p_motif:mot}:{})});await recharger();majArbre();if(vue==="valider")vValider()}catch(x){b.disabled=false;erreur(x)}
}
async function toutAccepter(b){
  if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Confirmer : tout publier ?";return}
  const l=aValider.filter(i=>String(i.auteur)===b.dataset.lot).sort((x,y)=>x.id-y.id);b.disabled=true;let ok=0,non=0;
  for(const i of l){b.textContent=`${ok+non+1} / ${l.length}`;try{await rpc("arbre_traiter",{p_id:i.id,p_action:"accepter"});ok++}catch(e){if(e.message==="refus"||e.message==="reseau"){erreur(e);break}non++}}
  try{await recharger();majArbre();if(vue==="valider")vValider();if(ok)dire(non?`${ok} publiées, ${non} à vérifier une par une`:"Tout est publié")}catch(e){erreur(e)}
}

/* ---- Notifications ---- */
const pushOk=()=>"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window;
const pastille=()=>{if(D?.role==="admin"&&navigator.setAppBadge&&installee())(D.attente?navigator.setAppBadge(D.attente):navigator.clearAppBadge()).catch(()=>{})};
const abonne=async()=>{const r=await navigator.serviceWorker.getRegistration();return r?r.pushManager.getSubscription():null};
const cleB64=k=>btoa(String.fromCharCode(...new Uint8Array(k))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const envSub=(s,an)=>rpc("arbre_push",{p_action:"ajouter",p_sub:{endpoint:s.endpoint,p256dh:cleB64(s.getKey("p256dh")),auth:cleB64(s.getKey("auth")),langue:LG||"fr",...(an?{anniv:an}:{})}});
async function blocNotif(){
  const z=$("#nt");if(!z)return;const t=(h,a="")=>{z.innerHTML=`<b>🔔 Notifications</b><p>${h}</p>${a?`<div class="acts">${a}</div>`:""}`};
  if(!pushOk()){t(iOS&&!installee()?"Sur iPhone, installe d'abord l'appli, puis ouvre-la avec son icône pour activer les notifications.":"Ce navigateur ne permet pas les notifications.",iOS&&!installee()?`<button class="btn g" data-o="installer">Installer l'appli</button>`:"");return}
  if(Notification.permission==="denied"){t("Les notifications sont bloquées pour ce site : autorise-les dans les réglages du navigateur.");return}
  let s=null;try{s=await abonne()}catch{}if(!$("#nt"))return;
  const adm=D.role==="admin";
  if(s&&Notification.permission==="granted"){let an="";try{an=(await envSub(s)).anniv||""}catch{}if(!$("#nt"))return;
    t(adm?"Activées sur cet appareil : tu es prévenu quand il y a des modifications à valider.":"Activées sur cet appareil.",'<button class="btn g" id="nte">Envoyer un essai</button><button class="btn g" id="ntr">Désactiver</button>');
    if(an){$("#nt p").insertAdjacentHTML("afterend",'<label for="nan">Anniversaires, le matin</label><select class="inp" id="nan"><option value="proches">Ma famille proche</option><option value="tous">Tout l\'arbre</option><option value="non">Jamais</option></select>');$("#nan").value=an;$("#nan").onchange=async e=>{try{await envSub(s,e.target.value);dire("Enregistré")}catch(x){erreur(x)}}}
    $("#nte").onclick=async e=>{e.target.disabled=true;try{await envSub(s);await rpc("arbre_push",{p_action:"essai",p_sub:{endpoint:s.endpoint}});dire("Essai envoyé : la notification arrive dans quelques secondes")}catch(x){erreur(x)}setTimeout(()=>e.target.disabled=false,4000)};
    $("#ntr").onclick=async e=>{e.target.disabled=true;try{await rpc("arbre_push",{p_action:"retirer",p_sub:{endpoint:s.endpoint}});await s.unsubscribe()}catch(x){erreur(x)}blocNotif()};return}
  t(!D.lot12?"Sois prévenu sur cet appareil quand il y a des modifications à valider.":adm?"Sois prévenu sur cet appareil : modifications à valider, et anniversaires le matin.":D.lot13?"Sois prévenu sur cet appareil quand tes corrections sont publiées, et le matin des anniversaires.":"Sois prévenu sur cet appareil le matin des anniversaires.",'<button class="btn" id="nta">Activer les notifications</button>');
  $("#nta").onclick=async e=>{e.target.disabled=true;
    try{const p=await Notification.requestPermission();if(p!=="granted"){blocNotif();return}
      let c=null;for(let i=0;i<6&&!c;i++){c=(await rpc("arbre_push",{p_action:"cle"})).cle;if(!c)await new Promise(o=>setTimeout(o,2500))}
      if(!c){dire("Le service de notifications ne répond pas : réessaie dans une minute");e.target.disabled=false;return}
      await navigator.serviceWorker.register("sw.js");const r=await navigator.serviceWorker.ready;
      const k=Uint8Array.from(atob(c.replace(/-/g,"+").replace(/_/g,"/")),x=>x.charCodeAt(0));
      await envSub(await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k}));dire("Notifications activées");blocNotif()}
    catch(x){if($("#nta"))$("#nta").disabled=false;["refus","reseau","donnees"].includes(x.message)?erreur(x):dire("Activation impossible sur cet appareil")}};
}
if("serviceWorker"in navigator)navigator.serviceWorker.addEventListener("message",async e=>{const v=e.data;if(D&&(["valider","anniv"].includes(v)||v==="export"&&D.role==="admin")){try{await recharger()}catch{}aller(v)}});
