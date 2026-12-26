// Lot 6 : souvenirs audio, photos de groupe, carte, quiz, parenté précise en arabe
/* ---- Oncles, tantes, cousins précis en arabe (عم / خال / عمة / خالة) ---- */
function lienAff(a,b){
  const l=lien(a,b);if(LG!=="ar"||!/^(oncle|tante|neveu|nièce|cousine? germaine?)$/.test(l))return l;
  const freres=(x,y)=>parents(x).some(z=>parents(y).includes(z)),f=P.get(b).s==="F";
  if(/^(oncle|tante)$/.test(l)){const q=parents(a).find(z=>z!==b&&freres(z,b));if(!q)return l;const m=P.get(q).s==="F";return m?(f?"خالة":"خال"):(f?"عمة":"عم")}
  if(/^(neveu|nièce)$/.test(l)){const q=parents(b).find(z=>z!==a&&freres(z,a));return q?(f?"بنت ":"ابن ")+(P.get(q).s==="F"?"الأخت":"الأخ"):l}
  for(const q of parents(a))for(const r of parents(b))if(q!==r&&freres(q,r)){const m=P.get(q).s==="F",g=P.get(r).s==="F";return(f?"بنت ":"ابن ")+(m?(g?"الخالة":"الخال"):(g?"العمة":"العم"))}
  return l;
}

/* ---- Souvenirs audio ---- */
const QUESTIONS=["Raconte ton enfance : la maison, l'école, les jeux.","Comment as-tu rencontré ton mari ou ta femme ?","Comment s'est passée l'arrivée en France ?","Quel souvenir gardes-tu de tes parents et grands-parents ?","Quelle recette, chanson ou histoire veux-tu transmettre ?"];
const minutes=s=>Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
async function chargerSons(x){
  const z=$("#sons");if(!z)return;
  try{const l=await rpc("arbre_sons",{p_personne:x});const q=$("#sons");if(!q||q.dataset.x!==x)return;
    q.innerHTML=l.map(s=>`<div class="bloc an"><p class="tx"><b>${esc(s.titre||"🎙")}</b></p><p class="mute">${minutes(s.duree||0)} · <span>${esc(s.auteur||"?")}, le ${new Date(s.cree_le).toLocaleDateString(LOC)}</span>${s.etat==="attente"?" · <span>en attente de validation</span>":""}</p><div class="acts"><button class="btn g" data-so="${Number(s.id)}">▶ Écouter</button>${s.a_moi||D.role==="admin"?`<button class="btn g" data-sx="${Number(s.id)}">Supprimer</button>`:""}</div></div>`).join("");
    q.onclick=async e=>{const b=e.target.closest("[data-sx]");if(!b)return;if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Confirmer ?";return}b.disabled=true;
      try{await rpc("arbre_audio",{p_action:"supprimer",p_personne:x,p_id:+b.dataset.sx,p_titre:null,p_duree:null,p_son:null});await recharger();vFiche();dire("Souvenir supprimé")}catch(z){b.disabled=false;erreur(z)}}}
  catch(e){if(e.message==="refus")erreur(e);else if($("#sons"))$("#sons").innerHTML=""}
}
const enBlob=u=>{const m=/^data:(audio\/[a-z0-9-]+);base64,([A-Za-z0-9+/=]+)$/.exec(u||"");if(!m)throw new Error("donnees");const s=atob(m[2]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:m[1]})};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-so]");if(!b)return;b.disabled=true;
  try{const u=URL.createObjectURL(enBlob(await rpc("arbre_son",{p_id:+b.dataset.so}))),a=document.createElement("audio");a.controls=true;a.src=u;a.style.width="100%";a.onerror=()=>dire("Ce téléphone ne sait pas lire cet enregistrement");b.closest(".acts").before(a);b.remove();a.play().catch(()=>{})}
  catch(z){b.disabled=false;erreur(z)}});
function vAudio(f){
  const x=foyer;let rec=null,flux=null,son=null,duree=0,t0=0,min=null;
  f.innerHTML=`<h1>Un souvenir audio</h1><p class="mute">Enregistre la voix de ${esc(prenom(P.get(x)))}, ou un souvenir sur cette personne. 10 minutes au plus.</p>
  <details class="bloc"><summary>Des idées de questions</summary><ul style="padding-inline-start:20px;margin:8px 0">${QUESTIONS.map(q=>`<li>${q}</li>`).join("")}</ul></details>
  <div class="rec"><button class="btn sup" id="rb">● Enregistrer</button><b id="rt" dir="ltr">0:00</b></div><p class="mute">Demande l'accord de la personne avant d'enregistrer.</p>
  <label for="rf">Ou choisis un fichier audio (message WhatsApp, dictaphone…)</label><input class="inp" type="file" id="rf" accept="audio/*,.opus,.m4a,.ogg"><div id="rp"></div>
  <form id="rs" hidden><label for="rn">Titre</label><input class="inp" id="rn" maxlength="150" autocomplete="off"><div class="acts"><button class="btn">Enregistrer</button></div></form><div class="acts"><button class="btn g" data-o="abandon">Annuler</button></div>`;
  const fin=()=>{clearInterval(min);flux?.getTracks().forEach(t=>t.stop());flux=null},pret=(b,d)=>{son=b;duree=d;const a=document.createElement("audio");a.controls=true;a.src=URL.createObjectURL(b);a.style.cssText="width:100%;margin:10px 0";a.onloadedmetadata=()=>{if(!duree&&isFinite(a.duration))duree=Math.round(a.duration)};$("#rp").replaceChildren(a);$("#rs").hidden=false};
  $("#rb").onclick=async()=>{
    if(rec?.state==="recording"){rec.stop();return}
    if(!navigator.mediaDevices||!window.MediaRecorder){dire("Enregistrement impossible sur cet appareil : choisis un fichier");return}
    try{flux=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch{dire("Autorise le micro pour enregistrer");return}
    if(!$("#rb")){fin();return}
    const ty=["audio/mp4;codecs=mp4a.40.2","audio/mp4","audio/webm;codecs=opus","audio/ogg;codecs=opus"].find(t=>MediaRecorder.isTypeSupported(t)),m=[];
    rec=new MediaRecorder(flux,{...(ty?{mimeType:ty}:{}),audioBitsPerSecond:32000});rec.ondataavailable=e=>e.data.size&&m.push(e.data);
    rec.onstop=()=>{const d=Math.round((Date.now()-t0)/1000);fin();if(!$("#rb"))return;$("#rb").textContent="● Recommencer";pret(new Blob(m,{type:(rec.mimeType||ty||"audio/webm").split(";")[0]}),d)};
    rec.start(1000);t0=Date.now();$("#rb").textContent="■ Arrêter";$("#rs").hidden=true;$("#rp").innerHTML="";
    min=setInterval(()=>{const s=(Date.now()-t0)/1000;if(!$("#rt")||s>=600){rec.state==="recording"&&rec.stop();if(!$("#rt"))fin();return}$("#rt").textContent=minutes(Math.floor(s))},500)};
  $("#rf").onchange=e=>{const g=e.target.files[0];if(!g)return;if(g.size>4e6){dire("Fichier trop lourd : 4 Mo au plus");e.target.value="";return}pret(g,0);if(!$("#rn").value)$("#rn").value=""};
  $("#rs").onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector(".btn");
    const ex=(son.name||"").split(".").pop().toLowerCase(),ty={opus:"audio/ogg",ogg:"audio/ogg",oga:"audio/ogg",m4a:"audio/mp4",mp3:"audio/mpeg",wav:"audio/wav",aac:"audio/aac",amr:"audio/amr","3gp":"audio/3gpp",webm:"audio/webm",mp4:"audio/mp4"}[ex]||son.type.split(";")[0];b.disabled=true;
    try{const u=await new Promise((o,n)=>{const r=new FileReader();r.onload=()=>o(r.result);r.onerror=n;r.readAsDataURL(son)}),d="data:"+ty+";base64,"+u.slice(u.indexOf(",")+1);
      const r=await rpc("arbre_audio",{p_action:"ajouter",p_personne:x,p_id:null,p_titre:$("#rn").value.trim(),p_duree:duree||0,p_son:d});await recharger();edite=false;majArbre();dire(r==="publie"?"Souvenir enregistré":"Envoyé pour validation")}
    catch(z){b.disabled=false;erreur(z)}};
}

/* ---- Qui est sur la photo ? ---- */
function identifier(i,x,z,retour){
  let l=[...(i.avec||[])].filter(y=>P.has(y));
  const dess=()=>{z.innerHTML=`<div class="bloc"><p style="margin:0 0 8px"><b>Qui est sur la photo ?</b></p><div class="acts" style="margin-top:0">${[i.de,...l].map(y=>`<span class="puce">${esc(nom(P.get(y)))}${y===i.de?"":`<button data-ot="${esc(y)}" aria-label="Retirer">✕</button>`}</span>`).join("")}</div><input class="inp" id="iq" type="search" autocomplete="off" placeholder="Chercher une personne" style="margin-top:10px"><div id="ir" class="liste"></div><p class="mute">Si un enfant est sur la photo, seules les personnes qui peuvent le voir verront cette photo.</p><div class="acts"><button class="btn" id="io">Enregistrer</button></div></div>`;
    $("#iq").oninput=e=>{$("#ir").innerHTML=chercher(e.target.value).filter(p=>p.id!==i.de&&!l.includes(p.id)).slice(0,5).map(p=>`<button class="p" data-aj="${esc(p.id)}"><b>${esc(nom(p))}</b><small>${esc(filiation(p.id))}</small></button>`).join("")};
    z.onclick=e=>{const a=e.target.closest("[data-aj]"),o=e.target.closest("[data-ot]");if(a){l.push(a.dataset.aj);dess();$("#iq").focus()}if(o){l=l.filter(y=>y!==o.dataset.ot);dess()}};
    $("#io").onclick=e=>retour(e.target,"photo_tag",{personnes:l},"Personnes enregistrées")};
  dess();
}

/* ---- Quiz ---- */
let quiz=null,quizTout=false;
const melange=l=>{for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
function questions(){
  const S=quizTout?null:autour(D.moi,4),t=[...P.values()].filter(p=>p.p&&(!S||S.has(p.id))),q=[],pris=new Set();
  const autres=(l,p,f)=>{const v=new Set([f(p)]),o=[];for(const y of melange([...l])){const n=f(y);if(!n||v.has(n))continue;v.add(n);o.push(n);if(o.length===3)break}return o};
  const aj=(k,p,ti,ok,o)=>{if(o.length<2||pris.has(k+p.id))return;pris.add(k+p.id);q.push({k,p:p.id,ti,ok,o:melange([ok,...o])})};
  for(const p of melange(t.filter(p=>p.f)).slice(0,14))aj("photo",p,"Qui est sur cette photo ?",nom(p),autres(t.filter(y=>y.s===p.s),p,nom));
  const li=t.map(p=>({p,l:lienAff(D.moi,p.id)})).filter(e=>e.l&&!/[(/]/.test(e.l));
  for(const e of melange([...li]).slice(0,14))aj("lien",e.p,"Qui est cette personne pour toi ?",e.l,autres(li.filter(y=>y.p.s===e.p.s),e,y=>y.l));
  for(const p of melange([...t])){const r=parents(p.id).map(y=>P.get(y)).filter(y=>y.p&&y.s)[0];if(r)aj("par",p,r.s==="F"?"Qui est sa mère ?":"Qui est son père ?",nom(r),autres(t.filter(y=>y.s===r.s&&y.id!==p.id&&!parents(p.id).includes(y.id)),r,nom));if(q.filter(z=>z.k==="par").length>12)break}
  const g=["photo","lien","par"].map(k=>q.filter(z=>z.k===k)),o=[];for(let i=0;o.length<10&&g.some(l=>l[i]);i++)for(const l of g)if(l[i]&&o.length<10)o.push(l[i]);return melange(o);
}
function vQuiz(){
  if(!quiz){page(`<h1>Quiz de la famille</h1><p>10 questions : reconnaître une photo, un lien de famille, un parent.</p><label class="coche"><input type="checkbox" id="qt" ${quizTout?"checked":""}> Tout l'arbre (plus difficile)</label><div class="acts"><button class="btn" id="qg">Commencer</button></div>`);
    $("#qg").onclick=()=>{quizTout=$("#qt").checked;const l=questions();if(l.length<3){dire("Pas encore assez de fiches complètes pour jouer");return}quiz={l,n:0,s:0};vQuiz()};return}
  if(quiz.n>=quiz.l.length){const{s,l}=quiz;quiz=null;page(`<h1>Résultat</h1><p class="score" dir="ltr">${s} / ${l.length}</p><p>${s===l.length?"Bravo, sans faute !":s>=l.length*.6?"Bien joué !":"Tu feras mieux la prochaine fois !"}</p><div class="acts"><button class="btn" data-v="quiz">Rejouer</button><button class="btn g" data-v="arbre">Arbre</button></div>`);return}
  const q=quiz.l[quiz.n],p=P.get(q.p);
  page(`<p class="mute" dir="ltr">${quiz.n+1} / ${quiz.l.length}</p><h1>${q.ti}</h1>${avatar(q.p,"gd qz")}${q.k==="photo"?"":`<p class="qn">${esc(nom(p))}</p>`}<div class="liste" id="qo">${q.o.map((o,i)=>`<button class="btn g qr" data-qr="${i}">${esc(o)}</button>`).join("")}</div><div class="acts" id="qs"></div>`);chargerPhotos();
  $("#qo").onclick=e=>{const b=e.target.closest("[data-qr]");if(!b||$("#qo").dataset.f)return;$("#qo").dataset.f=1;const ok=q.o[+b.dataset.qr]===q.ok;if(ok)quiz.s++;
    document.querySelectorAll(".qr").forEach(z=>{if(q.o[+z.dataset.qr]===q.ok)z.classList.add("bon");else if(z===b)z.classList.add("faux")});
    $("#qs").innerHTML=`<b>${ok?"Bonne réponse !":"Raté !"}</b><button class="btn" id="qx">Suivant</button>`;$("#qx").onclick=()=>{quiz.n++;vQuiz()};$("#qx").focus()};
}

/* ---- Carte des lieux ---- */
let lfl=null,carteMode="bl";
const chargerLeaflet=()=>lfl??=new Promise((o,n)=>{const c=document.createElement("link");c.rel="stylesheet";c.href="leaflet/leaflet.css";document.head.append(c);const s=document.createElement("script");s.src="leaflet/leaflet.js";s.onload=o;s.onerror=()=>{lfl=null;n(new Error("reseau"))};document.head.append(s)});
const cleLieu=s=>plat(s).replace(/[^\p{L}\p{N}]+/gu," ").trim().slice(0,200);
async function vCarte(){
  page(`<h1>Carte de la famille</h1><label for="cm" class="mute">Afficher</label><select class="inp" id="cm"><option value="bl">Lieux de naissance</option><option value="vi">Où l'on vit aujourd'hui</option></select><div id="map" role="application" aria-label="Carte"></div><div id="cinfo"></div>`);
  $("#cm").value=carteMode;let L0,LX;
  try{[,LX]=await Promise.all([chargerLeaflet(),rpc("arbre_lieux",{})])}catch(e){erreur(e);return}
  if(vue!=="carte"||!$("#map"))return;L0=window.L;
  const m=L0.map("map",{scrollWheelZoom:true}).setView([40,-1],4);L0.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:17,referrerPolicy:"strict-origin-when-cross-origin",attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(m);
  const g=L0.layerGroup().addTo(m);let place=null;
  const groupes=()=>{const G=new Map();for(const p of P.values()){const v=p[carteMode];if(!v)continue;const k=cleLieu(v);if(!k)continue;if(!G.has(k))G.set(k,{n:v,l:[]});G.get(k).l.push(p)}return G};
  const dess=cadre=>{g.clearLayers();const G=groupes(),pts=[],non=[],pos=new Map();
    for(const[k,e]of G){const c=LX[k];if(!c){non.push([k,e]);continue}const q=c.map(z=>z.toFixed(3)).join();if(!pos.has(q))pos.set(q,{c,n:e.n,k,l:[]});pos.get(q).l.push(...e.l)}
    for(const e of pos.values()){pts.push(e.c);const r=Math.min(30,11+Math.sqrt(e.l.length)*4),z=L0.marker(e.c,{icon:L0.divIcon({className:"rond",iconSize:[2*r,2*r],html:String(e.l.length)}),title:e.n}).addTo(g);
      z.bindPopup(()=>{const d=document.createElement("div");d.innerHTML=`<b class="tx">${esc(e.n)}</b><div class="pop">${e.l.slice(0,30).map(p=>`<button data-p="${esc(p.id)}">${esc(nom(p))}</button>`).join("")}${e.l.length>30?`<span>+ ${e.l.length-30}</span>`:""}</div>${D.role==="admin"?`<button class="btn g" data-dp="${esc(e.k)}">Déplacer ce lieu</button>`:""}`;return d},{maxHeight:260})}
    if(cadre&&pts.length)m.fitBounds(pts,{padding:[40,40],maxZoom:10});
    const i=$("#cinfo");i.innerHTML=(G.size?"":"<p>Aucun lieu noté pour l'instant.</p>")+(non.length?D.role==="admin"?`<div class="bloc" style="margin-top:12px"><p><b>${non.length} lieux à placer</b></p><p class="mute">Le nom des lieux est envoyé à OpenStreetMap pour les trouver, jamais le nom des personnes.</p><div class="acts"><button class="btn" id="cpl">Placer automatiquement</button></div><p id="cet" role="status"></p><details><summary>Placer à la main</summary><div class="acts">${non.map(([k,e])=>`<button class="btn g tx" data-dp="${esc(k)}">${esc(e.n)}</button>`).join("")}</div></details></div>`:`<p class="mute">${non.length} lieux ne sont pas encore sur la carte.</p>`:"");
    if($("#cpl"))$("#cpl").onclick=()=>auto(non)};
  const garder=async(k,a,b)=>{await rpc("arbre_lieu_maj",{p_cle:k,p_lat:a,p_lon:b});LX[k]=[a,b]};
  const auto=async non=>{$("#cpl").disabled=true;let ok=0,n=0;
    for(const[k,e]of non){if(vue!=="carte"||!$("#cet"))return;$("#cet").textContent=`${++n} / ${non.length}`;
      const es=e.n.split(",").map(s=>s.trim()).filter(Boolean),q=[...new Set([es.join(", "),es.length>2?[es[0],es[es.length-1]].join(", "):null].filter(Boolean))];
      try{for(const z of q){const r=await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=fr&countrycodes=ma,fr,nl,be,de,es,dz,tn,it,ch,lu,gb&q="+encodeURIComponent(z),{referrerPolicy:"strict-origin-when-cross-origin"});if(!r.ok)throw 0;const j=await r.json();await new Promise(o=>setTimeout(o,1200));if(j[0]){await garder(k,+j[0].lat,+j[0].lon);ok++;break}}}
      catch(z){if(z?.message==="refus"){erreur(z);return}if($("#cet"))$("#cet").textContent="";dire("Recherche interrompue : réessaie plus tard");dess(false);return}}
    if(vue!=="carte")return;dess(true);dire(ok+" lieux placés")};
  $("#cm").onchange=e=>{carteMode=e.target.value;dess(true)};
  $(".page").addEventListener("click",e=>{const b=e.target.closest("[data-dp]");if(!b)return;place=b.dataset.dp;m.closePopup();$("#map").scrollIntoView({block:"center"});$("#map").classList.add("vise");dire("Touche la carte au bon endroit")});
  m.on("click",async e=>{if(!place)return;const k=place;place=null;$("#map").classList.remove("vise");try{await garder(k,+e.latlng.lat.toFixed(5),+e.latlng.lng.toFixed(5));dess(false);dire("Lieu placé")}catch(z){erreur(z)}});
  dess(true);
}
