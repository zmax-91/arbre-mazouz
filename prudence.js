// Messages clairs quand on ajoute ou modifie une fiche, et contrôle des doublons
const bandeau2=(k,h)=>`<div class="ban ${k}" role="note">${ic(k==="aj"?"ajout":"modifier")}<div>${h}</div></div>`;
// Même son : Mohammed = Mohamed, Fatima = Fatma, Youssef = Yousef, Myriam = Miriam
const son=t=>plat(t).replace(/^(\S+).*/,"$1").replace(/3/g,"").replace(/ph/g,"f").replace(/ou|oo/g,"u").replace(/dj/g,"j").replace(/y|ee/g,"i").replace(/[^a-z0-9\u0600-\u06ff]/g,"").replace(/(.)\1+/g,"$1").replace(/[eh]+$/,"").replace(/^fatma$/,"fatima");
const parentele=x=>uniq([...parents(x),...conjointsDe(x).map(e=>e[1]),...enfantsDe(x),...fratrie(x)]);
// Fiches qui ressemblent à celle qu'on ajoute : dans la famille, ou même nom, ou même année
function jumeaux(c,x){
  const a=son(c.prenom||""),pro=P.has(x)?parentele(x):[],nm=son(c.nom||""),ne=son(c.nom_epouse||""),an0=+String(c.naissance||"").slice(0,4)||0;if(!a)return[];
  return[...P.values()].filter(q=>{if(q.id===x||sansNom(q)||son(q.p)!==a)return false;if(pro.includes(q.id))return true;
    const b=+an(q.b,q.bb)||0;if(an0&&b&&Math.abs(an0-b)>2)return false;
    const qn=[son(q.n||""),son(q.ne||"")].filter(Boolean),m=[nm,ne].filter(Boolean);return m.some(n=>qn.includes(n))||an0&&b&&(!m.length||!qn.length)})
    .sort((p,q)=>pro.includes(q.id)-pro.includes(p.id)).slice(0,5).map(q=>q.id);
}
const puces=l=>`<div class="puces">${l.map(y=>`<button type="button" class="btn g tx" data-pc="${esc(y)}">${esc(prenom(P.get(y)))}${vie(P.get(y))?` <small>${esc(an(P.get(y).b,P.get(y).bb)||"")}</small>`:""}</button>`).join("")}</div>`;
function bandeauAjout(x,cle,titre){
  const l=(cle?{pere:parents(x),mere:parents(x),conjoint:conjointsDe(x).map(e=>e[1]),enfant:enfantsDe(x),fratrie:fratrie(x)}[cle]:parentele(x));
  return bandeau2("aj",`<b>Tu ajoutes une nouvelle personne dans l'arbre.</b> <span>Vérifie d'abord qu'elle n'y est pas déjà.</span>${l.length?`<p><span>Déjà enregistrés :</span></p>${puces(l)}<p class="mute">C'est l'une de ces personnes ? Touche son nom pour ouvrir sa fiche, sans rien ajouter.</p>`:""}`);
}
const bandeauModif=p=>bandeau2("mo",`<b><span>Tu modifies la fiche de</span> <span class="tx">${esc(nom(p))}</span></b> <span>Pour une autre personne, annule et choisis Ajouter.</span>`);
document.addEventListener("click",e=>{const b=e.target.closest("[data-pc]");if(!b)return;const x=b.dataset.pc;if(!P.has(x))return;fermerVis();edite=false;relation=null;if(telActif())telAller(x,true);else choisir(x);ficheOuverte=true;vFiche()});

/* ---- Fenêtre « tu es sur le point de… » : renvoie vrai si la personne confirme ---- */
function confirmer(titre,corps,oui,brancher){
  return new Promise(ok=>{const d=boite();let r=false;
    d.innerHTML=`<div class="vt"><b>${titre}</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div>${corps}<div class="acts" style="margin-top:14px"><button class="btn" id="cfo">${oui}</button><button class="btn g" data-fx>Revenir</button></div>`;
    d.addEventListener("close",()=>ok(r),{once:true});$("#cfo").onclick=()=>{r=true;fermerVis()};brancher?.(d)});
}
async function verifierAjout(c,x,titre,rel,famille){
  const l=jumeaux(c,x),adm=D.role==="admin",qui=`<p class="gros"><b class="tx">${esc([c.prenom,c.prenom2,c.filiation,c.nom||c.nom_epouse].filter(Boolean).join(" "))}</b><br><span class="mute"><span>${titre}</span> <span class="tx">${esc(prenom(P.get(x)))}</span>${c.naissance?` · <span class="tx">${esc(date(c.naissance))}</span>`:""}</span></p>`;
  if(!l.length)return adm||confirmer("Tu ajoutes une nouvelle personne",qui+"<p>Elle n'existe pas encore dans l'arbre ?</p>","Oui, ajouter");
  const pro=parentele(x);
  return confirmer("Cette personne existe peut-être déjà",`<p>Tu veux ajouter :</p>${qui}<p><b>Fiches qui lui ressemblent :</b></p><div class="liste">${l.map(y=>`<div class="bloc jum"><span><b class="tx">${esc(nom(P.get(y)))}</b><small>${esc(filiation(y))}</small></span>${pro.includes(y)?`<button class="btn" data-pc="${esc(y)}">C'est elle, ouvrir sa fiche</button>`:`<button class="btn" data-rl="${esc(y)}">C'est elle, la relier</button>`}</div>`).join("")}</div>`,"Non, c'est une autre personne : ajouter",
    d=>{$("#cfo").classList.add("g");d.querySelectorAll("[data-rl]").forEach(b=>b.onclick=()=>{fermerVis();agir($("#ok")||b,"lien",x,{rel,autre:b.dataset.rl,famille},"Lien ajouté")})});
}
async function verifierModif(p,c){
  const av={prenom:p.p,prenom2:p.p2,prenom_ar:p.pa,filiation:p.fd,nom:p.n,nom_epouse:p.ne,sexe:p.s,naissance:p.b,naissance_brut:p.bb,naissance_lieu:p.bl,naissance_pays:p.bp,situation:p.si,metier:p.mt,ville:p.vi,decede:p.m,deces:p.d,deces_brut:p.db,deces_lieu:p.dl,sans_dua:p.sd},
    a=son(p.p||""),b=son(c.prenom||""),autre="prenom"in c&&!sansNom(p)&&a!==b&&!a.startsWith(b||"-")&&!b.startsWith(a);
  if(D.role==="admin"&&!autre)return true;
  const l=Object.keys(c).filter(k=>CH[k]).map(k=>`<p><span>${CH[k]} :</span> <s class="tx mute">${esc(val(k,av))}</s> → <b class="tx">${esc(val(k,c))}</b></p>`).join("")+Object.keys(c.unions||{}).map(f=>`<p><span>Union :</span> <b>${STATUT[c.unions[f]]||"non précisé"}</b></p>`).join("");
  return confirmer(autre?"Attention, tu changes le prénom":"Tu modifies une fiche",`<p class="gros"><span>Fiche de</span> <b class="tx">${esc(nom(p))}</b></p>${autre?`<div class="ban al">⚠<div><b>C'est bien la même personne ?</b> <span>Si tu veux ajouter quelqu'un d'autre, reviens et choisis Ajouter. Sinon cette fiche serait remplacée.</span></div></div>`:""}<div class="bloc">${l}</div>`,autre?"Oui, c'est la même personne":"Envoyer");
}
// À valider : l'administrateur voit les doublons que l'invité ne peut pas voir
const alerteDoublon=i=>{if(i.type!=="ajout"||i.statut!=="attente"||D.role!=="admin")return"";const l=jumeaux(i.champs.fiche||{},i.personne);return l.length?`<div class="ban al">⚠<div><b>Doublon possible</b>${l.map(y=>`<p><button type="button" class="btn g tx" data-pv="${esc(y)}">${esc(nom(P.get(y)))}</button> <small>${esc(filiation(y))}</small></p>`).join("")}</div></div>`:""};
document.addEventListener("click",e=>{const b=e.target.closest("[data-pv]");if(b&&P.has(b.dataset.pv))aller("arbre",b.dataset.pv)});
