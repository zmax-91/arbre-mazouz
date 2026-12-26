// Lot 12 : saisie rapide par famille, demande à la famille, questions guidées pour les invités
/* ---- Saisie rapide ---- */
const versTexte=i=>{if(!i)return"";const[a,m,j]=i.split("-");return[j,m,a].filter(Boolean).join("/")};
function versIso(t){ // « 1977 », « 6/1977 », « 20/06/1977 »
  t=t.trim();if(!t)return"";const m=/^(?:(?:(\d{1,2})[\/.\- ])?(\d{1,2})[\/.\- ])?((?:1[5-9]|20)\d\d)$/.exec(t);if(!m)return null;
  const j=m[1]&&+m[1],mo=m[2]&&+m[2],a=+m[3];if(a>new Date().getFullYear()||mo&&(mo<1||mo>12)||j&&(j<1||j>new Date(a,mo,0).getDate()))return null;
  return[m[3],mo&&String(mo).padStart(2,"0"),j&&String(j).padStart(2,"0")].filter(Boolean).join("-");
}
let sFam=null,sN=0;
const incomplet=p=>!p.k&&(!p.p||!p.n||!p.b&&!p.bb);
function famillesASaisir(){
  const l=[],vu=new Set();for(let n=1;n<13;n++){const S=autour(D.moi,n);for(const[f,v]of FA)if(!vu.has(f)&&[...v.P,...v.E].some(x=>S.has(x))){vu.add(f);l.push(f)}}
  for(const f of FA.keys())if(!vu.has(f))l.push(f);
  return l.filter(f=>[...FA.get(f).P,...FA.get(f).E].some(x=>peutModifier(x)&&incomplet(P.get(x))));
}
function vSaisie(){
  if(!sFam){sFam=famillesASaisir();sN=0}
  if(sN>=sFam.length){page(`<h1>Saisie rapide</h1><p>${sFam.length?"C'était la dernière famille. Merci !":"Rien à compléter pour l'instant."}</p><div class="acts">${sFam.length?'<button class="btn" id="sz">Recommencer</button>':""}<button class="btn g" data-v="arbre">Arbre</button></div>`);if($("#sz"))$("#sz").onclick=()=>{sFam=null;vSaisie()};return}
  const f=FA.get(sFam[sN]);if(!f){sN++;vSaisie();return}
  const M=[...f.P,...f.E].filter(x=>peutModifier(x)&&!P.get(x).k),pere=f.P.map(x=>P.get(x)).find(p=>p.s==="M"&&p.n),c=(k,p,v,t,l)=>`<label><small>${l}</small><input class="inp" data-k="${k}" data-x="${esc(p.id)}" maxlength="120" autocomplete="off" value="${esc(v)}" ${t?`placeholder="${esc(t)}"`:""} ${v?"":'data-vide="1"'}></label>`;
  page(`<h1>Saisie rapide</h1><p class="mute"><span>Famille ${sN+1} sur ${sFam.length}</span></p><h2 class="tx">${esc(f.P.map(x=>nom(P.get(x))).join(" & ")||f.E.map(x=>nom(P.get(x))).join(", "))}</h2><p class="mute">Naissance : l'année suffit (1977), ou la date entière (20/06/1977). Laisse vide si tu ne sais pas.</p>
  <form id="sf">${M.map(x=>{const p=P.get(x);return`<div class="bloc srow"><p class="mute"><span>${f.P.includes(x)?"Parent":"Enfant"}</span>${p.s==="F"?" ♀":p.s==="M"?" ♂":""}${p.m?" †":""}</p>${c("p",p,p.p,"","Prénom")}${D.lot11?c("p2",p,p.p2,"","2e prénom"):""}${c("n",p,p.n,"","Nom")}${c("b",p,versTexte(p.b),p.bb||"","Naissance")}</div>`}).join("")}
  <div class="acts">${pere&&f.E.some(x=>M.includes(x)&&!P.get(x).n)?`<button type="button" class="btn g" id="sp"><span>Nom du père pour tous :</span> <span class="tx">${esc(pere.n)}</span></button>`:""}</div>
  <div class="acts"><button class="btn">Enregistrer et suivant</button><button type="button" class="btn g" id="ss">Passer</button>${sN?'<button type="button" class="btn g" id="sr">Précédent</button>':""}<button type="button" class="btn g" id="sv2">Voir dans l'arbre</button></div></form>`);
  const Q=$("#sf");Q.querySelector('[data-vide]:not([data-k=p2])')?.focus({preventScroll:true});
  Q.addEventListener("focusout",e=>{const z=e.target,k=z.dataset?.k;if(k==="p"||k==="p2")z.value=cp1(z.value);if(k==="n")z.value=cpN(z.value);if(k==="b")z.setAttribute("aria-invalid",versIso(z.value)===null)});
  if($("#sp"))$("#sp").onclick=()=>f.E.forEach(x=>{const z=Q.querySelector(`[data-k=n][data-x="${CSS.escape(x)}"]`);if(z&&!z.value)z.value=pere.n});
  $("#ss").onclick=()=>{sN++;vSaisie()};if($("#sr"))$("#sr").onclick=()=>{sN--;vSaisie()};$("#sv2").onclick=()=>aller("arbre",M[0]);
  Q.onsubmit=async e=>{e.preventDefault();const env=[];
    for(const x of M){const p=P.get(x),v=k=>Q.querySelector(`[data-k=${k}][data-x="${CSS.escape(x)}"]`),ch={},b=versIso(v("b").value);
      if(b===null){v("b").setAttribute("aria-invalid",true);v("b").focus();dire("Date non reconnue : écris 1977 ou 20/06/1977");return}
      const s=(k,c,a,o)=>{const n=a.trim();if(n!==(o||""))ch[c]=n||null};s("p","prenom",cp1(v("p").value)||"",p.p);if(v("p2"))s("p2","prenom2",cp1(v("p2").value)||"",p.p2);s("n","nom",cpN(v("n").value)||"",p.n);if(b!==(p.b||""))ch.naissance=b||null;
      if(Object.keys(ch).length)env.push([x,ch])}
    if(!env.length){sN++;vSaisie();return}
    const bt=Q.querySelectorAll("button");bt.forEach(z=>z.disabled=true);let r="",n=0;
    try{for(const[x,ch]of env){r=await rpc("arbre_modifier",{p_personne:x,p_champs:ch});n++}}catch(z){erreur(z)}
    try{if(n)await recharger()}catch(z){erreur(z)}
    if(n===env.length){dire(r==="publie"?"Enregistré":"Envoyé pour validation");if(vue==="saisie"){sN++;vSaisie()}}else bt.forEach(z=>z.disabled=false)};
}

/* ---- Demander à la famille ---- */
const QUOI={"prénom":["le prénom","الاسم الشخصي","de voornaam"],"nom":["le nom de famille","الاسم العائلي","de achternaam"],"date de naissance":["la date de naissance (l'année suffit)","تاريخ الميلاد (السنة تكفي)","de geboortedatum (het jaar is genoeg)"],"lieu de naissance":["le lieu de naissance","مكان الميلاد","de geboorteplaats"]};
function demander(x){
  const p=P.get(x),t=trous(p),d=boite();
  d.innerHTML=`<div class="vt"><b>Demander à la famille</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><p style="margin:0"><b>Que veux-tu demander ?</b></p>${t.map(k=>`<label class="coche"><input type="checkbox" name="dq" value="${esc(k)}" checked> <span>${k[0].toUpperCase()+k.slice(1)}</span></label>`).join("")}
  <p style="margin:12px 0 0"><b>Langue du message</b></p><div class="acts" style="margin-top:8px">${["fr","nl","ar"].map(k=>`<button class="btn g" data-ml="${k}">${drap(k)}<span lang="${k}">${LANGUES[k]}</span></button>`).join("")}</div>
  <label for="dt" style="margin-top:14px">Message, que tu peux modifier</label><textarea class="inp" id="dt" rows="7"></textarea><div class="acts"><a class="btn wa" id="dw" target="_blank" rel="noopener noreferrer">Envoyer par WhatsApp</a><button class="btn g" id="dk">Copier</button></div><p class="mute">La personne peut te répondre sur WhatsApp, ou compléter la fiche elle-même si elle a un accès.</p>`;
  const langue=suivreLangue(d),pa=parents(x).map(y=>P.get(y).p).filter(Boolean),u=location.origin+location.pathname+"?p="+encodeURIComponent(x);
  const lien=()=>$("#dw").href="https://wa.me/?text="+encodeURIComponent($("#dt").value),maj=()=>{const l=langue(),i={fr:0,ar:1,nl:2}[l],q=[...d.querySelectorAll("[name=dq]:checked")].map(z=>"• "+QUOI[z.value][i]).join("\n"),n=[p.p,p.p2,p.n].filter(Boolean).join(" ")||"?";
    $("#dt").value=l==="ar"?`السلام عليكم، أكمل شجرة العائلة. هل تعرف هذه المعلومات عن ${n}${pa.length?` (ابن أو ابنة ${pa.join(" و")})`:""}؟\n${q}\n\nيمكنك الرد هنا، أو إكمال البطاقة برابطك: ${u}`
      :l==="nl"?`Hallo, ik vul de familiestamboom aan. Weet jij dit over ${n}${pa.length?` (kind van ${pa.join(" en ")})`:""}?\n${q}\n\nJe kunt hier antwoorden, of de kaart zelf aanvullen met je toegang: ${u}`
      :`Bonjour, je complète l'arbre de la famille. Sais-tu me dire, pour ${n}${pa.length?` (${p.s==="F"?"fille":p.s==="M"?"fils":"enfant"} de ${pa.join(" et ")})`:""} :\n${q}\n\nTu peux me répondre ici, ou compléter la fiche avec ton accès : ${u}`;lien()};maj();
  d.querySelectorAll("[name=dq]").forEach(z=>z.onchange=maj);d.querySelectorAll("[data-ml]").forEach(z=>z.addEventListener("click",maj));$("#dt").oninput=lien;
  $("#dk").onclick=()=>navigator.clipboard.writeText($("#dt").value).then(()=>dire("Message copié")).catch(()=>dire("Copie impossible : sélectionne le message"));
}

/* ---- Questions guidées ---- */
const accueilVu=v=>{try{if(v)localStorage.setItem("arbre_accueil","1");return localStorage.getItem("arbre_accueil")==="1"}catch{return true}};
function accueil(){
  const moi=P.get(D.moi);if(!moi)return;accueilVu(true);
  const d=boite(),env=new Map(),aj=[],E=[],met=(x,k,v)=>{if(v)env.set(x,{...env.get(x),[k]:v})};let n=-1;
  const an4=(x,t)=>E.push({h:`<h2>${t}</h2><p class="tx"><b>${esc(nom(P.get(x)))}</b></p><label for="ga">Année ou date entière (1950 ou 12/05/1950)</label><input class="inp" id="ga" maxlength="10" autocomplete="off">`,f:()=>{const b=versIso($("#ga").value);if(b===null)throw"Date non reconnue : écris 1977 ou 20/06/1977";met(x,"naissance",b)}});
  if(!moi.b)an4(moi.id,"Ta date de naissance ?");
  if(!moi.bl)E.push({h:'<h2>Où es-tu né(e) ?</h2><label for="gl">Ville, pays</label><input class="inp" id="gl" maxlength="120" autocomplete="off">',f:()=>met(moi.id,"naissance_lieu",$("#gl").value.trim())});
  for(const y of parents(moi.id)){const p=P.get(y);if(!p.k&&!p.b&&!p.bb&&peutModifier(y))an4(y,p.s==="F"?"L'année de naissance de ta mère ?":p.s==="M"?"L'année de naissance de ton père ?":"L'année de naissance de ton parent ?")}
  if(peutModifier(moi.id)){const fs=famsP(moi.id),fn=()=>{const v=$("#gp").value.trim();if(!v)return;const b=versIso($("#gb").value);if(b===null)throw"Date non reconnue : écris 1977 ou 20/06/1977";aj.push({rel:"enfant",famille:$("#gf")?.value||fs[0]||null,fiche:{prenom:cp1(v),...(moi.n&&moi.s==="M"?{nom:moi.n}:{}),...($("#gs").value?{sexe:$("#gs").value}:{}),...(b?{naissance:b}:{})}})};
    E.push({h:()=>{const l=[...enfantsDe(moi.id).map(y=>prenom(P.get(y))),...aj.map(a=>a.fiche.prenom)];return`<h2>Tes enfants</h2><p>${l.length?`<span>Déjà notés :</span> <b class="tx">${esc(l.join(", "))}</b>`:"Aucun enfant noté pour l'instant."}</p><p class="mute">S'il en manque un, ajoute-le ici. Sinon, passe à la suite.</p><label for="gp">Prénom</label><input class="inp" id="gp" maxlength="120" autocomplete="off"><label for="gs">Sexe</label><select class="inp" id="gs"><option value="">Non précisé</option><option value="F">Femme</option><option value="M">Homme</option></select><label for="gb">Naissance</label><input class="inp" id="gb" maxlength="10" placeholder="2010" autocomplete="off">${fs.length>1?`<label for="gf">Avec</label><select class="inp" id="gf">${fs.map(f=>`<option value="${esc(f)}">${esc(FA.get(f).P.filter(y=>y!==moi.id).map(y=>nom(P.get(y))).join(", ")||"?")}</option>`).join("")}</select>`:""}<div class="acts"><button class="btn g" id="gx">Ajouter cet enfant</button></div>`},f:fn,
      apres:()=>$("#gx").onclick=()=>{try{if(!$("#gp").value.trim()){$("#gp").focus();return}fn();dess()}catch(z){dire(z)}}})}
  const tete='<div class="vt"><b>Bienvenue</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div>';
  const dess=()=>{
    if(n<0){d.innerHTML=`${tete}<p><span>Bonjour</span> <b class="tx">${esc(prenom(moi))}</b> !</p><p>Quelques petites questions pour compléter l'arbre. Une minute, et tu peux passer celles que tu veux.</p><p class="mute">Tes réponses sont vérifiées avant d'être publiées.</p><div class="acts"><button class="btn" id="gn">Commencer</button><button class="btn g" data-fx>Plus tard</button></div>`;$("#gn").onclick=()=>{n=0;dess()};return}
    if(n>=E.length){fin();return}
    const e=E[n];d.innerHTML=`${tete}<p class="mute" dir="ltr">${n+1} / ${E.length}</p>${typeof e.h==="function"?e.h():e.h}<div class="acts"><button class="btn" id="gn">Suivant</button><button class="btn g" id="gq">Passer</button></div>`;e.apres?.();
    d.querySelector("input")?.focus();const va=()=>{try{e.f();n++;dess()}catch(z){dire(z)}};$("#gn").onclick=va;$("#gq").onclick=()=>{n++;dess()};d.querySelectorAll("input").forEach(z=>z.onkeydown=k=>{if(k.key==="Enter"){k.preventDefault();va()}})};
  const fin=async()=>{
    d.innerHTML=`${tete}<p>Envoi…</p>`;let r="",faute=null;
    try{for(const[x,c]of env){r=await rpc("arbre_modifier",{p_personne:x,p_champs:c});env.delete(x)}while(aj.length){r=await rpc("arbre_action",{p_type:"ajout",p_personne:moi.id,p_champs:aj[0]});aj.shift()}}catch(z){faute=z}
    if(r)try{await recharger();majArbre()}catch{}
    if(faute){erreur(faute);if(!d.open||faute.message==="refus")return;d.innerHTML=`${tete}<p>L'envoi n'est pas terminé. Tes réponses sont encore là.</p><div class="acts"><button class="btn" id="gn">Réessayer</button></div>`;$("#gn").onclick=fin;return}
    d.innerHTML=`${tete}<p><b>${r?"Merci ! Tes réponses sont enregistrées.":"C'est tout, merci !"}</b></p>${r==="attente"?"<p>Elles apparaîtront dans l'arbre après validation.</p>":""}<p>Tu peux aussi ajouter ta photo, écrire un souvenir ou corriger une fiche en la touchant.</p><div class="acts"><button class="btn" id="gh">Ajouter ma photo</button>${D.lot13&&pushOk()&&r==="attente"?'<button class="btn g" id="gz">Être prévenu de la réponse</button>':""}<button class="btn g" data-fx>Voir l'arbre</button></div>`;if($("#gz"))$("#gz").onclick=()=>{fermerVis();aller("valider")};
    $("#gh").onclick=()=>{fermerVis();aller("arbre",D.moi);edite="photo";ficheOuverte=true;vFiche()}};
  dess();
}
