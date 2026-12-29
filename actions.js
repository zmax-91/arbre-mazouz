// Lot 3 : ajouts, liens, photos, anniversaires, impression, sauvegarde
/* ---- Photos ---- */
const cachePh=new Map();let phEnCours=false;
const image=x=>{const p=P.get(x),c=cachePh.get(x);return p?.f&&c&&c.v===p.f?`<img src="${esc(c.i)}" alt="">`:SILH};
const avatar=(x,k="")=>`<i class="av ${k}" data-ph="${esc(x)}">${image(x)}</i>`;
async function chargerPhotos(){
  if(phEnCours||!D)return;
  const l=uniq([...document.querySelectorAll("[data-ph]")].map(e=>e.dataset.ph)).filter(x=>{const p=P.get(x);return p?.f&&cachePh.get(x)?.v!==p.f}).slice(0,40);
  if(!l.length)return;phEnCours=true;let ok=true;
  try{const r=await rpc("arbre_photos",{p_ids:l});
    for(const x of l){const p=P.get(x);if(p)cachePh.set(x,{v:p.f,i:/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(r[x]||"")?r[x]:""});}
    document.querySelectorAll("[data-ph]").forEach(e=>{if(l.includes(e.dataset.ph)&&cachePh.get(e.dataset.ph)?.i)e.innerHTML=image(e.dataset.ph)})}
  catch{ok=false}
  phEnCours=false;if(ok)chargerPhotos();
}

/* ---- Envoyer une action ---- */
async function agir(b,type,x,champs,fait,suite){
  b.disabled=true;
  try{const r=await rpc("arbre_action",{p_type:type,p_personne:x,p_champs:champs});await recharger();
    edite=false;if(r==="publie"&&suite&&P.has(suite))foyer=suite;majArbre();dire(r==="publie"?fait:"Envoyé pour validation")}
  catch(e){b.disabled=false;erreur(e)}
}
function majArbre(){
  if(!P.has(foyer))foyer=D.moi;
  if(!P.has(racine))centrerSur(foyer);
  if(vue!=="arbre"){dessin=null;return}
  calcul();if(!dessin.pose.has(foyer)){centrerSur(foyer);dessin=null}else deplier(foyer);
  if(!dessin){calcul();dessiner();vFiche();amener(foyer,true)}else{refaire(foyer);vFiche();amener(foyer)}
}

/* ---- Ajouter une personne ---- */
let relation=null;
const RELS=[["pere","Père","parent","M"],["mere","Mère","parent","F"],["conjoint","Conjoint(e)","conjoint",""],["enfant","Enfant","enfant",""],["fratrie","Frère ou sœur","fratrie",""]];
const seuls=x=>famsP(x).filter(f=>FA.get(f).P.length===1);
function vAjout(f){
  const x=foyer,p=P.get(x),pa=parents(x),pos=RELS.filter(r=>r[2]==="parent"?pa.length<2&&!pa.some(y=>P.get(y).s===r[3]):r[2]==="fratrie"?pa.length:true),R=pos.find(r=>r[0]===relation);
  if(!R){relation=null;f.innerHTML=`<div class="ehaut"><h1>Ajouter à la famille ${esc(de(prenom(p)))}</h1><button class="btn g" data-o="abandon">Annuler</button></div>${bandeauAjout(x)}<p style="margin:12px 0 0"><b>Qui veux-tu ajouter ?</b></p><div class="cbs">${pos.map(r=>carre(`data-rel="${r[0]}"`,{pere:"homme",mere:"femme",conjoint:"couple",enfant:"enfant",fratrie:"fratrie"}[r[0]],r[1])).join("")}</div>${pa.length?"":'<p class="mute">Pour ajouter un frère ou une sœur, ajoute d\'abord un parent.</p>'}`;return}
  const rel=R[2],s=seuls(x),noms=l=>l.map(y=>prenom(P.get(y))).join(", "),pere=p.s==="M"?p:conjointsDe(x).map(e=>P.get(e[1])).find(q=>q.s==="M");
  const nomP=rel==="enfant"?pere?.n:R[0]==="pere"||rel==="fratrie"?p.n:"",fr=rel==="parent"?fratrie(x):[];
  let choix="";const mari=rel==="conjoint"?(p.s==="M"&&p.n?p:null):R[0]==="mere"?pa.map(y=>P.get(y)).find(q=>q.s==="M"&&q.n):null;
  if(rel==="enfant"&&conjointsDe(x).length)choix=`<label for="af">Avec qui ?</label><select class="inp" id="af">${conjointsDe(x).map(([u,y])=>`<option value="${esc(u)}">${esc(nom(P.get(y)))}</option>`).join("")}<option value="">Autre parent inconnu</option></select>`;
  if(rel==="conjoint"&&s.some(u=>FA.get(u).E.length))choix=`<label for="af">Est aussi le parent de…</label><select class="inp" id="af"><option value="">Aucun enfant déjà affiché</option>${s.filter(u=>FA.get(u).E.length).map(u=>`<option value="${esc(u)}">${esc(noms(FA.get(u).E))}</option>`).join("")}</select>`;
  const ch=(id,l,v="",x="")=>`<label for="${id}">${l}</label><input class="inp" id="${id}" maxlength="120" autocomplete="off" value="${esc(v)}" ${x}>`,sx=!R[3],da=champDate("b","Naissance");
  f.innerHTML=`<form>${entete(R[1]+" "+esc(de(prenom(p))),"Ajouter")}${bandeauAjout(x,R[0])}${fr.length?`<p class="mute">Sera aussi parent de : ${esc(noms(fr))}</p>`:""}
  <div class="deux"><div>${ch("ep","Prénom","?",'onfocus="if(this.value===\'?\')this.select()"')}</div><div>${ch("en",'<span id="enl">Nom</span>',nomP)}</div><div class="pl" id="dbl"></div>${LG==="ar"?`<div>${ch("ea","Prénom en arabe","",'dir="rtl" lang="ar"')}</div>`:""}${D.lot11?`<div>${ch("ep2","2e prénom")}</div>`:""}${mari&&D.lot10?`<div id="ned" hidden>${ch("ene","Nom d'épouse",mari.n)}</div>`:""}${champBen(null,false)}</div>
  ${choix}${sx?`<div class="dsx">${da}${champSexe(rel==="conjoint"?{M:"F",F:"M"}[p.s]:"")}</div>`:da}${champLieu("","")}
  <label class="coche"><input type="checkbox" id="em"> Personne décédée</label><div id="dec" hidden>${champDate("d","Décès")}</div>
  </form>`;
  $("#em").onchange=e=>$("#dec").hidden=!e.target.checked;
  const fe=()=>{if(!$("#ned"))return;const o=(R[3]||$("#es").value)==="F";$("#ned").hidden=!o;$("#enl").textContent=o?"Nom de jeune fille":"Nom"};fe();if($("#es"))$("#es").onchange=fe;
  const fam=()=>$("#af")?.value||null;
  // La personne est peut-être déjà dans l'arbre
  const cher=()=>{const l=$("#ep").value.trim().length<2?[]:trouver($("#ep").value+" "+$("#en").value,x);
    $("#dbl").innerHTML=l.length?`<p class="vide">Déjà dans l'arbre ? Si oui, touche son nom pour la relier :</p>${l.map(y=>`<button type="button" class="p" data-ex="${esc(y)}"><b>${esc(nom(P.get(y)))}</b><small>${esc(filiation(y))}</small></button>`).join("")}`:""};
  $("#ep").oninput=$("#en").oninput=cher;
  $("#dbl").onclick=e=>{const b=e.target.closest("[data-ex]");if(!b)return;if(!b.dataset.ok){b.dataset.ok=1;b.querySelector("small").textContent="Touche encore pour confirmer le lien";return}
    agir(b,"lien",x,{rel,autre:b.dataset.ex,famille:fam()},"Lien ajouté")};
  f.querySelector("form").onsubmit=async e=>{e.preventDefault();const v=i=>$("#"+i).value.replace(/\s+/g," ").trim(),c={};
    try{if(v("ep"))c.prenom=cp1(v("ep"));if($("#ep2")&&v("ep2"))c.prenom2=cp1(v("ep2"));if(v("en"))c.nom=cpN(v("en"));if($("#ned")&&!$("#ned").hidden&&v("ene"))c.nom_epouse=cpN(v("ene"));if($("#ea")&&v("ea"))c.prenom_ar=v("ea");if(!v("ep"))throw"Indique au moins le prénom";const sx=R[3]||v("es");if(sx)c.sexe=sx;
      const b=lireDate("b");if(b)c.naissance=b;if(v("ebl"))c.naissance_lieu=v("ebl");if($("#efd")&&v("efd"))c.filiation=benNet(v("efd"),R[3]||$("#es")?.value);if($("#ebp")&&v("ebp"))c.naissance_pays=pays(v("ebp"));
      if($("#em").checked){c.decede=true;const d=lireDate("d");if(d)c.deces=d}}catch(t){dire(String(t));return}
    const fa=fam();if(await verifierAjout(c,x,R[1]+" de",rel,fa)&&$("#ok"))agir($("#ok"),"ajout",x,{rel,famille:fa,fiche:c},"Personne ajoutée")};
}
function trouver(t,sauf){const m=plat(t).split(/\s+/).filter(Boolean);return m.length?[...P.values()].filter(q=>q.id!==sauf&&m.every((w,i)=>i||/[\u0600-\u06ff]/.test(w)?plat(tous(q)).includes(w):plat(q.p).startsWith(w))).slice(0,5).map(q=>q.id):[]}

/* ---- Corriger les liens (administrateur) ---- */
function vLiens(f){
  const x=foyer,p=P.get(x),b=(t,per,fam,role)=>`<button class="btn g" data-act="retrait" data-per="${esc(per)}" data-fam="${esc(fam)}" data-role="${role}">${t}</button>`,l=[];
  famsE(x).forEach(u=>FA.get(u).P.length&&l.push(`<p>Enfant de <b>${esc(FA.get(u).P.map(y=>nom(P.get(y))).join(" et "))}</b></p>${b("Détacher de ces parents",x,u,"E")}`));
  famsP(x).forEach(u=>{const o=FA.get(u).P.find(y=>y!==x);if(o)l.push(`<p>Union avec <b>${esc(nom(P.get(o)))}</b></p>${b("Retirer "+esc(prenom(P.get(o)))+" de cette union",o,u,"P")}`);
    FA.get(u).E.forEach(y=>l.push(`<p>Parent de <b>${esc(nom(P.get(y)))}</b></p>${b("Détacher "+esc(prenom(P.get(y))),y,u,"E")}`))});
  const n=plat(p.p).split(/[ ,]/)[0];
  f.innerHTML=`<h1>Liens ${esc(de(prenom(p)))}</h1><p class="mute">Détacher ne supprime personne. Tout peut être annulé dans « À valider ».</p>${l.map(h=>`<div class="bloc" style="margin-bottom:8px">${h}</div>`).join("")||"<p>Aucun lien.</p>"}
  <h2>Fusionner avec un doublon</h2><p class="mute">Cette fiche est gardée. Elle récupère les liens et les infos manquantes de l'autre, qui disparaît.</p><label for="fq" class="mute">Prénom et nom du doublon</label><input class="inp" id="fq" autocomplete="off"><div id="fr" class="liste"></div>
  <div class="acts"><button class="btn" data-o="abandon">Terminé</button></div>`;
  const go=()=>{$("#fr").innerHTML=trouver($("#fq").value,x).map(y=>`<button class="p" data-act="fusion" data-autre="${esc(y)}"><b>${esc(nom(P.get(y)))}</b><small>${esc(filiation(y)||"sans autre info")}</small></button>`).join("")};
  $("#fq").value=n&&p.n?n+" "+p.n:"";$("#fq").oninput=go;go();
}
function agirLien(b){
  const d=b.dataset;
  if(!d.ok){d.ok=1;(b.querySelector("small")||b).textContent="Confirmer ?";return}
  if(d.act==="retrait")agir(b,"retrait",d.per,{famille:d.fam,role:d.role},"Lien retiré");
  else if(d.act==="fusion")agir(b,"fusion",foyer,{autre:d.autre},"Doublon fusionné");
}

/* ---- Texte d'une demande, pour « À valider » ---- */
function texteDemande(i){
  const c=i.champs,qui=`<b>${esc(i.nom||"?")}</b>`,rel={parent:"parent",enfant:"enfant",conjoint:"conjoint(e)",fratrie:"frère ou sœur"}[c.rel];
  if(i.type==="ajout"){const f=c.fiche||{},a=FA.get(c.famille)?.P.filter(y=>y!==i.personne).map(y=>nom(P.get(y)));return`<p><span>Nouvelle personne :</span> <b>${esc([f.prenom,f.prenom2,f.nom].filter(Boolean).join(" "))}</b>${f.naissance?", "+esc(date(f.naissance)):""}${f.naissance_lieu?", "+esc(f.naissance_lieu):""}${f.decede?", <span>décédé(e)</span>":""}</p><p>Lien : ${rel} ${"de "+qui}${a?.length?" et "+esc(a.join(", ")):""}</p>${alerteDoublon(i)}`}
  if(i.type==="lien")return`<p><b>${esc(i.autre_nom)}</b> relié(e) comme ${rel} de ${qui}</p>`;
  if(i.type==="retrait")return`<p>${qui} : lien retiré</p>`;
  if(i.type==="suppression")return`<p>Fiche supprimée</p>`;
  if(i.type==="fusion")return`<p>Doublon <b>${esc(i.autre_nom)}</b> fusionné dans cette fiche</p>`;
  const ph=imgOk(i.vignette)?`<img src="${esc(i.vignette)}" alt="Photo concernée" width="120" height="120" style="border-radius:10px">`:"",lg=[date(i.date_photo),i.legende].filter(Boolean).join(", ");
  if(i.type==="photo")return`<p>Nouvelle photo${lg?" : "+esc(lg):""}</p>${ph}${i.statut==="attente"&&c.photo?`<div class="acts"><button class="btn g" data-gd="${Number(c.photo)}">Voir en grand</button></div>`:""}`;
  if(i.type==="photo_suppr")return`<p>Photo supprimée</p>${ph}`;
  if(i.type==="photo_maj")return`<p>${"principale"in c?(c.principale?"Photo épinglée":"Photo désépinglée"):`Date et légende : <b>${esc([date(c.date),c.legende].filter(Boolean).join(", ")||"vides")}</b>`}</p>${ph}`;
  if(i.type==="photo_tag")return`<p>Personnes sur la photo : <b>${esc([i.personne,...(c.personnes||[])].filter(y=>P.has(y)).map(y=>nom(P.get(y))).join(", "))}</b></p>${ph}`;
  if(i.type==="audio")return`<p>Nouveau souvenir audio</p><p class="tx"><b>${esc(i.titre)}</b> ${minutes(i.duree||0)}</p>${i.statut==="refusee"?"":`<div class="acts"><button class="btn g" data-so="${Number(c.audio)}">▶ Écouter</button></div>`}`;
  if(i.type==="audio_suppr")return`<p>Souvenir audio supprimé</p><p class="tx">${esc(i.titre)}</p>`;
  if(i.type==="tradition")return`<p>Nouvelle recette ou tradition :</p><p class="tx"><b>${esc(c.titre)}</b></p><p class="tx" style="white-space:pre-wrap">${esc(c.texte)}</p>${i.statut==="attente"?'<div class="acts"><button class="btn g" data-v="traditions">Voir en entier</button></div>':""}`;
  if(i.type==="tradition_suppr")return`<p>Recette ou tradition supprimée :</p><p class="tx">${esc(c.titre)}</p>`;
  if(i.type==="anecdote")return`<p>Nouvelle anecdote :</p><p class="tx">${esc(i.texte)}</p>`;
  if(i.type==="anecdote_suppr")return`<p>Anecdote supprimée :</p><p class="tx">${esc(i.texte)}</p>`;
  if(i.type==="anecdote_maj")return`<p>Anecdote modifiée. Avant :</p><p class="tx mute">${esc(i.texte)}</p><p>Après :</p><p class="tx">${esc(c.texte)}</p>`;
  return"";
}

/* ---- Anniversaires ---- */
let annivTout=false;
function vAnniv(){
  const pr=annivTout?null:autour(D.moi,2),a=new Date();a.setHours(0,0,0,0);
  const l=[...P.values()].filter(p=>!p.m&&p.b?.length===10&&(!pr||pr.has(p.id))).map(p=>{const[y,m,j]=p.b.split("-").map(Number);let d=new Date(a.getFullYear(),m-1,j);if(d<a)d=new Date(a.getFullYear()+1,m-1,j);return{p,d,n:Math.round((d-a)/864e5),age:d.getFullYear()-y}}).filter(e=>e.age<111).sort((x,y)=>x.d-y.d);
  page(`<h1>Anniversaires</h1>${D.lot12?'<div class="bloc" id="nt" style="margin-bottom:12px"></div>':""}<label class="coche"><input type="checkbox" id="at" ${annivTout?"checked":""}> Tout l'arbre, pas seulement ma famille proche</label><p class="mute">Seulement les personnes vivantes dont le jour de naissance est connu.</p>${l.length?'<div class="acts" style="margin-bottom:6px"><button class="btn g" id="cal">Ajouter à mon calendrier</button></div><p class="mute">Le fichier contient les anniversaires de cette liste, chaque année, avec un rappel le matin.</p>':""}<div class="liste">${l.slice(0,60).map(e=>carte(e.p.id,`${e.n===0?"Aujourd'hui !":e.n===1?"Demain":e.d.toLocaleDateString(LOC,{weekday:"long",day:"numeric",month:"long"})+(e.n<31?", dans "+e.n+" jours":"")} · ${e.age} ans`)+(e.n===0&&e.p.id!==D.moi?`<div class="acts" style="margin:0 0 8px"><a class="btn wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${esc(encodeURIComponent(LG==="ar"?`عيد ميلاد سعيد يا ${prenom(e.p)}! 🎂`:LG==="nl"?`Gefeliciteerd met je verjaardag, ${prenom(e.p)}! 🎂`:`Joyeux anniversaire ${prenom(e.p)} ! 🎂`))}">Souhaiter par WhatsApp</a></div>`:"")).join("")||"<p>Aucune date complète pour l'instant.</p>"}</div>`);
  if($("#cal"))$("#cal").onclick=()=>telecharger(new Blob([calendrier(l.map(e=>e.p))],{type:"text/calendar;charset=utf-8"}),"anniversaires-mazouz.ics");
  if(D.lot12)blocNotif();
  $("#at").onchange=e=>{annivTout=e.target.checked;vAnniv()};
}

/* ---- Impression : ce qui est ouvert à l'écran, sur une page A3 (ou PDF) ---- */
let imprime=false;
function imprimer(){
  const c=dessin.cartes,x0=Math.min(...c.map(k=>k.x))-20,x1=Math.max(...c.map(k=>k.x+W))+20,y0=Math.min(...c.map(k=>k.y))-20,y1=Math.max(...c.map(k=>k.y+k.h))+40;
  const av=[vx,vy,vk],L=1500,Ht=1030;vk=Math.min(1.2,L/(x1-x0),Ht/(y1-y0));vx=-x0*vk+(L-(x1-x0)*vk)/2;vy=-y0*vk;imprime=true;poserVue();
  addEventListener("afterprint",()=>{[vx,vy,vk]=av;imprime=false;poserVue()},{once:true});
  if(vk<.35)dire("Arbre très large : ferme des branches pour un texte plus lisible");
  formatPage("A3 landscape;margin:8mm");setTimeout(()=>print(),60);
}

/* ---- Sauvegarde au format GEDCOM (relisible par Ancestry, Geneanet...) ---- */
function gedcom(ex={}){
  const MG=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"],n=s=>String(s||"").replace(/[\r\n]+/g," ").replace(/@/g,"@@");
  const dt=(i,b)=>{if(!i)return b?`2 DATE (${n(b)})`:"";const[a,m,j]=i.split("-");return"2 DATE "+[j&&+j,m&&MG[m-1],a].filter(Boolean).join(" ")};
  const l=["0 HEAD","1 SOUR ArbreMazouz","1 GEDC","2 VERS 5.5.1","2 FORM LINEAGE-LINKED","1 CHAR UTF-8","1 SUBM @S1@","0 @S1@ SUBM","1 NAME Arbre Mazouz"],ii=new Map([...P.keys()].map((x,i)=>[x,"@I"+(i+1)+"@"])),ff=new Map([...FA.keys()].map((x,i)=>[x,"@F"+(i+1)+"@"]));
  for(const p of P.values()){l.push(`0 ${ii.get(p.id)} INDI`,`1 NAME ${n([p.p,p.p2,p.fd].filter(Boolean).join(" "))} /${n(p.n).replace(/\//g," ")}/`);if(p.ne)l.push("2 _MARNM "+n(p.ne));if(p.s)l.push("1 SEX "+p.s);
    if(p.b||p.bb||lieuN(p))l.push("1 BIRT",dt(p.b,p.bb),lieuN(p)?"2 PLAC "+n(lieuN(p)):"");
    if(p.m){const d=dt(p.d,p.db);l.push(d||p.dl?"1 DEAT":"1 DEAT Y",d,p.dl?"2 PLAC "+n(p.dl):"")}
    for(const t of ex.notes?.get(p.id)||[]){t.split(/\r?\n/).forEach((g,i)=>{const m=n(g).match(/.{1,200}/gsu)||[""];l.push((i?"2 CONT ":"1 NOTE ")+m[0]);m.slice(1).forEach(r=>l.push("2 CONC "+r))})}
    for(const i of[...(ex.photos?.get(p.id)||[])].sort((a,b)=>b.prim-a.prim))l.push("1 OBJE","2 FILE "+i.nom.replace(/\//g,"\\"),"3 FORM "+i.nom.slice(-3),"2 TITL "+n([nom(p),date(i.date),i.legende].filter(Boolean).join(", ")),i.prim?"2 _PRIM Y":"");
    famsE(p.id).forEach(f=>l.push("1 FAMC "+ff.get(f)));famsP(p.id).forEach(f=>l.push("1 FAMS "+ff.get(f)))}
  for(const[f,v]of FA){l.push(`0 ${ff.get(f)} FAM`);const h=v.P.find(x=>P.get(x).s==="M")||v.P.find(x=>P.get(x).s!=="F");v.P.forEach(x=>l.push((x===h?"1 HUSB ":"1 WIFE ")+ii.get(x)));v.E.forEach(x=>l.push("1 CHIL "+ii.get(x)));
    if(D.unions?.[f]==="maries"||D.unions?.[f]==="divorces")l.push("1 MARR Y");if(D.unions?.[f]==="divorces")l.push("1 DIV Y")}
  return l.filter(Boolean).concat("0 TRLR").join("\r\n")+"\r\n";
}
