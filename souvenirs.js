// Lot 12 : découvrir, frise, la famille en chiffres, recettes et traditions
const SOUS={carte:"decouvrir",quiz:"decouvrir",frise:"decouvrir",chiffres:"decouvrir",traditions:"decouvrir",saisie:"completer",import:"invitations",export:"invitations"};
function vDecouvrir(){
  const l=[["traditions","Recettes et traditions","Les plats et coutumes de la famille"],["frise","Frise de la famille","Naissances et décès, décennie par décennie"],["chiffres","La famille en chiffres","Prénoms, générations, villes…"],["carte","Carte","Où la famille est née, où elle vit"],["quiz","Quiz","10 questions pour jouer ensemble"]].filter(e=>e[0]!=="traditions"||D.lot12);
  page(`<h1>Découvrir</h1><div class="tuiles">${l.map(([v,t,s])=>`<button class="tuile" data-v="${v}">${ic(v)}<b>${t}</b><small>${s}</small></button>`).join("")}</div>`);
}

/* ---- Frise ---- */
let friseTout=false;const friseFerme=new Set(); // décennies repliées, le temps de la visite
function vFrise(){
  const S=friseTout?null:autour(D.moi,4),ev=[];
  for(const p of P.values()){if(S&&!S.has(p.id))continue;const n=an(p.b,p.bb),d=p.m&&an(p.d,p.db);if(n)ev.push([+n,p.b||String(n),p,"n"]);if(d)ev.push([+d,p.d||String(d),p,"d"])}
  ev.sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:0);const G=new Map();for(const e of ev){const k=Math.floor(e[0]/10)*10;if(!G.has(k))G.set(k,[]);G.get(k).push(e)}
  page(`<h1>Frise de la famille</h1><label class="coche"><input type="checkbox" id="ft" ${friseTout?"checked":""}> Tout l'arbre, pas seulement mes proches et cousins</label><p class="mute">Les dates de mariage ne sont pas dans l'arbre.</p><div class="fleg"><span class="fcp nai">★ <span>Naissance</span></span><span class="fcp dcd">● <span>Décès</span></span></div><div class="frise">${[...G].map(([k,l])=>{const nn=l.filter(e=>e[3]==="n").length,nd=l.length-nn;return`<details class="fdec" data-dec="${k}" ${friseFerme.has(k)?"":"open"}><summary><b dir="ltr">${k} – ${k+9}</b>${nn?`<span class="fcp nai" title="Naissance">★ ${nn}</span>`:""}${nd?`<span class="fcp dcd" title="Décès">● ${nd}</span>`:""}</summary>${l.map(([a,i,p,t])=>`<button class="fr ${t==="n"?"nai":"dcd"}" data-p="${esc(p.id)}"><span class="fsg" role="img" aria-label="${t==="n"?"Naissance":"Décès"}">${t==="n"?"★":"●"}</span><span><b class="tx">${esc(nom(p))}</b><small>${esc(t==="n"?date(p.b,p.bb):date(p.d,p.db))}</small></span>${avatar(p.id)}</button>`).join("")}</details>`}).join("")||"<p>Aucune date pour l'instant.</p>"}</div>`);
  document.querySelectorAll(".fdec").forEach(d=>d.ontoggle=()=>friseFerme[d.open?"delete":"add"](+d.dataset.dec));chargerPhotos();
  $("#ft").onchange=e=>{friseTout=e.target.checked;vFrise()};
}

/* ---- En chiffres ---- */
function vChiffres(){
  const T0=[...P.values()],n=T0.length,m=T0.filter(p=>p.m).length,top=(l,k=6)=>{const c=new Map();for(const v of l)if(v){const q=plat(v);if(!c.has(q))c.set(q,[v,0]);c.get(q)[1]++}return[...c.values()].filter(e=>e[1]>1).sort((a,b)=>b[1]-a[1]).slice(0,k)};
  const pr=s=>top(T0.filter(p=>p.s===s&&p.p).map(p=>p.p.split(/[ ,.]/)[0]).filter(v=>/\p{L}{2}/u.test(v))),nf=top(T0.map(p=>p.n).filter(v=>/\p{L}{2}/u.test(v||""))),vi=top(T0.map(p=>(p.bl||"").split(",")[0].trim()));
  const memo=new Map(),prof=x=>{if(memo.has(x))return memo.get(x);memo.set(x,1);const r=1+Math.max(0,...enfantsDe(x).map(prof));memo.set(x,r);return r},gen=Math.max(...P.size?[...P.keys()].map(prof):[0]);
  const gf=[...FA.values()].sort((a,b)=>b.E.length-a.E.length)[0],doy=T0.filter(p=>!p.m&&p.b&&new Date().getFullYear()-p.b.slice(0,4)<106).sort((a,b)=>a.b<b.b?-1:1)[0];
  const dec=new Map();for(const p of T0){const a=an(p.b,p.bb);if(a>=1900){const k=Math.floor(a/10)*10;dec.set(k,(dec.get(k)||0)+1)}}const D2=[...dec].sort((a,b)=>a[0]-b[0]);
  const bar=(l,tx=true)=>{const M=Math.max(1,...l.map(e=>e[1]));return`<div class="bars">${l.map(([t,v])=>`<span class="${tx?"tx":""}">${esc(t)}</span><i style="width:${Math.round(v/M*100)}%"></i><b>${v}</b>`).join("")}</div>`},ca=(v,t)=>`<div class="bloc chi"><b>${v}</b><span>${t}</span></div>`,bl=(t,l,x)=>l.length?`<h2>${t}</h2>${bar(l,x)}`:"";
  const dat=T0.filter(p=>p.k||an(p.b,p.bb)).length,pc=v=>Math.round(v/n*100)+" %";
  page(`<h1>La famille en chiffres</h1><div class="tuiles">${ca(n,"personnes")}${ca(gen,"générations")}${ca(FA.size,"foyers")}${ca(m,"personnes décédées")}${ca(pc(dat),"avec une date de naissance")}${ca(pc(T0.filter(p=>p.f).length),"avec une photo visible")}</div>
  ${gf?.E.length>2?`<h2>La plus grande fratrie</h2><p><b>${gf.E.length} enfants</b></p><div class="liste">${gf.P.map(x=>carte(x)).join("")}</div>`:""}${doy?`<h2>Doyen ou doyenne</h2><p class="mute">Parmi les personnes dont la date est connue.</p>${carte(doy.id)}`:""}
  ${bl("Prénoms féminins les plus donnés",pr("F"))}${bl("Prénoms masculins les plus donnés",pr("M"))}${bl("Noms de famille",nf)}${bl("Lieux de naissance",vi)}${bl("Naissances par décennie",D2)}`);
}

/* ---- Recettes et traditions ---- */
let trad=[];const GENRE={recette:"Recette",tradition:"Tradition"};
async function vTraditions(){
  page('<h1>Recettes et traditions</h1><div class="acts" style="margin:0 0 12px"><button class="btn" data-td="0">Ajouter</button></div><div id="res" class="tuiles"><p>Chargement…</p></div>');
  try{trad=await rpc("arbre_traditions",{});if(vue!=="traditions")return;
    $("#res").innerHTML=trad.map(t=>`<button class="tuile" data-tv="${Number(t.id)}">${imgOk(t.vignette)?`<img src="${esc(t.vignette)}" alt="" width="96" height="96">`:ic("traditions")}<b class="tx">${esc(t.titre)}</b><small><span>${GENRE[t.genre]}</span>${P.has(t.personne)?` · <span class="tx">${esc(prenom(P.get(t.personne)))}</span>`:""}${t.etat==="attente"?" · <span>en attente de validation</span>":""}</small></button>`).join("")||"<p>Rien pour l'instant. Commence par le plat que tout le monde réclame !</p>"}
  catch(e){erreur(e)}
}
async function voirTradition(id){
  const t=trad.find(t=>t.id===id);if(!t)return;const d=boite(),q=P.get(t.personne),sien=D.role==="admin"||t.a_moi;
  d.innerHTML=`<div class="vt"><b class="tx">${esc(t.titre)}</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><div id="tph"></div><p class="mute">${GENRE[t.genre]}</p><p class="tx" style="white-space:pre-wrap">${esc(t.texte)}</p>${q?`<h2>Transmis par</h2>${carte(q.id)}<div id="tso"></div><div class="acts"><button class="btn g" data-tr="${esc(q.id)}">Enregistrer sa voix</button></div>`:""}${sien?`<div class="acts">${D.role==="admin"||t.etat==="attente"?`<button class="btn g" data-td="${Number(t.id)}">Modifier</button>`:""}<button class="btn g sup" id="tx">Supprimer</button></div>`:""}`;
  if($("#tx"))$("#tx").onclick=async e=>{const b=e.target;if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Confirmer ?";return}b.disabled=true;try{await rpc("arbre_tradition",{p_action:"supprimer",p_id:t.id,p_champs:{}});fermerVis();dire("Supprimé");vTraditions()}catch(z){b.disabled=false;erreur(z)}};
  if(t.photo)rpc("arbre_tradition_photo",{p_id:t.id}).then(u=>{if($("#tph")&&imgOk(u))$("#tph").innerHTML=`<img src="${esc(u)}" alt="" style="width:100%;border-radius:12px">`}).catch(()=>{});
  if(q)rpc("arbre_sons",{p_personne:q.id}).then(l=>{if($("#tso"))$("#tso").innerHTML=l.filter(s=>s.etat!=="attente").map(s=>`<div class="bloc" style="margin-top:8px"><p class="tx" style="margin:0"><b>${esc(s.titre||"🎙")}</b></p><div class="acts"><button class="btn g" data-so="${Number(s.id)}">▶ Écouter</button></div></div>`).join("")}).catch(()=>{});
}
function editerTradition(id){
  const t=trad.find(t=>t.id===id)||{genre:"recette",titre:"",texte:""},d=boite();let ph=null,pe=P.has(t.personne)?t.personne:"";
  d.innerHTML=`<div class="vt"><b>${id?"Modifier":"Ajouter une recette ou une tradition"}</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><form id="tf"><label for="tg">C'est…</label><select class="inp" id="tg"><option value="recette">Une recette</option><option value="tradition">Une tradition</option></select><label for="tt">Titre</label><input class="inp" id="tt" maxlength="150" required autocomplete="off" value="${esc(t.titre)}"><label for="te">Ingrédients, étapes, ou l'histoire de cette coutume</label><textarea class="inp" id="te" rows="8" maxlength="8000" required>${esc(t.texte)}</textarea>
  <label for="tq">Qui l'a transmise ? (facultatif)</label><div id="tc"></div><input class="inp" id="tq" type="search" autocomplete="off" placeholder="Chercher une personne"><div id="tz" class="liste"></div><label for="tp">Photo (facultatif)</label><input class="inp" type="file" id="tp" accept="image/*,.heic,.heif,.tif,.tiff,${EXT_RAW.map(e=>"."+e).join(",")}"><p class="mute" id="tm">Toute la famille invitée verra cette photo : évite d'y montrer des enfants.</p><div class="acts"><button class="btn">Enregistrer</button><button type="button" class="btn g" data-fx>Annuler</button></div></form>`;
  $("#tg").value=t.genre;const qui=()=>{$("#tc").innerHTML=pe?`<div class="acts" style="margin:0 0 8px"><span class="puce">${esc(nom(P.get(pe)))}<button type="button" id="to" aria-label="Retirer">✕</button></span></div>`:"";$("#tq").hidden=!!pe;if($("#to"))$("#to").onclick=()=>{pe="";qui()}};qui();
  $("#tq").oninput=e=>{$("#tz").innerHTML=chercher(e.target.value).slice(0,5).map(p=>`<button type="button" class="p" data-tk="${esc(p.id)}"><b>${esc(nom(p))}</b><small>${esc(filiation(p.id))}</small></button>`).join("")};
  $("#tz").onclick=e=>{const b=e.target.closest("[data-tk]");if(b){pe=b.dataset.tk;$("#tz").innerHTML="";$("#tq").value="";qui()}};
  $("#tp").onchange=async e=>{const g=e.target.files[0];ph=null;if(!g)return;const av=$("#tm").textContent;$("#tm").textContent="Conversion de la photo…";
    try{const q=await ouvrirPhoto(g),c=source(q.im,q.rot),s=Math.min(c.width,c.height),[k,x]=toile(s,s);x.drawImage(c,(c.width-s)/2,(c.height-s)/2,s,s,0,0,s,s);ph={grande:optimiser(c).d,vignette:reduire(k,240,240).toDataURL("image/jpeg",.82)};if($("#tm"))$("#tm").textContent="Photo prête."}
    catch{if($("#tm")){$("#tm").textContent=av;e.target.value=""}dire("Image illisible : essaie en JPG ou PNG")}};
  $("#tf").onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector(".acts:last-child .btn");b.disabled=true;
    try{const r=await rpc("arbre_tradition",{p_action:id?"modifier":"ajouter",p_id:id||null,p_champs:{genre:$("#tg").value,titre:$("#tt").value.trim(),texte:$("#te").value.trim(),personne:pe,...ph}});fermerVis();dire(r==="publie"?"Enregistré":"Envoyé pour validation");if(D.role!=="admin")recharger().then(onglets).catch(()=>{});vTraditions()}
    catch(z){b.disabled=false;erreur(z)}};
}
document.addEventListener("click",e=>{const v=e.target.closest("[data-tv]"),d=e.target.closest("[data-td]"),r=e.target.closest("[data-tr]");
  if(v)voirTradition(+v.dataset.tv);else if(d)editerTradition(+d.dataset.td||0);else if(r){fermerVis();aller("arbre",r.dataset.tr);edite="audio";ficheOuverte=true;vFiche()}
  else if(e.target.closest("#vis [data-p]"))fermerVis()});
