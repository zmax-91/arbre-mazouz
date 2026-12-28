// Bandeau du haut, contact, et reprise du nom des parents
/* ---- Qui a fait l'arbre ---- (les noms viennent de la base privée, jamais écrits ici) */
const AUTEURS=["I19111459799","I19111456295","I19111474304"];
function bandeau(){
  const l=AUTEURS.map(x=>P.get(x)).filter(Boolean),n=l.map(prenom),f=l.find(p=>p.n)?.n||"",fin=n.pop(),et={ar:" و",nl:" en "}[LG]||" et ",qui=n.length?n.join(LG==="ar"?"، ":", ")+et+fin:fin||"";
  const t={ar:`شجرة عائلية بناها على مدى سنوات ${qui} ${f}`,nl:`Deze stamboom is in de loop der jaren opgebouwd door ${qui} ${f}`}[LG]||`Arbre généalogique construit au fil des années par ${qui} ${f}`;
  if(l.length)$("#menu").insertAdjacentHTML("beforeend",`<p class="mt tx">${esc(t)}</p>`);
  $("#titre").innerHTML=`${l.length?`<p class="tx">${esc(t)}</p>`:"<p></p>"}<button data-v="notice" style="margin-inline-start:auto">${ic("notice")}<span>Notice</span></button><button data-o="signaler" aria-label="Un problème, une idée ?">${ic("anecdotes")}<span>Un problème, une idée ?</span></button>`;
}
/* ---- Signaler, proposer ---- (adresse encodée, pour limiter les robots à spam) */
const courriel=()=>atob("bWF6b3V6LnJhY2hpZEBnbWFpbC5jb20=");
function signaler(){
  const m=(o,c)=>`mailto:${courriel()}?subject=${encodeURIComponent("Arbre Mazouz : "+T(o))}&body=${encodeURIComponent(c.map(T).join("\n\n")+"\n")}`,d=boite();
  d.innerHTML=`<div class="vt"><b>Un problème, une idée ?</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div>
  <div class="liste"><div class="bloc"><b>Signaler une erreur ou un bug</b><p>Explique précisément ce qui s'est passé : la fiche concernée, ce que tu as fait et ce qui s'est affiché. Ajoute si possible une capture d'écran.</p><p class="mute">Sur la capture, cache l'adresse de la page : elle peut contenir ton accès personnel.</p><div class="acts"><a class="btn" href="${esc(m("erreur ou bug",["Fiche concernée :","Ce que j'ai fait :","Ce qui s'est affiché :","Téléphone ou ordinateur :"]))}">Signaler par e-mail</a></div></div>
  <div class="bloc"><b>Proposer une suggestion</b><p>Une idée pour améliorer ou compléter l'application ? Toutes les suggestions sont les bienvenues.</p><div class="acts"><a class="btn" href="${esc(m("suggestion",["Mon idée :"]))}">Proposer par e-mail</a></div></div></div>
  <p class="mute"><span>Ou écris directement à :</span> <bdi class="tx" style="user-select:all">${esc(courriel())}</bdi></p>`;
}
/* ---- Reprendre le nom du père ou de la mère ---- */
const enfantsSansNom=x=>enfantsDe(x).filter(y=>!P.get(y).n&&peutModifier(y));
function reprendreNom(x){
  const p=P.get(x),b=[];
  if(!p.n)for(const y of parents(x).sort((a,b)=>(P.get(a).s==="F")-(P.get(b).s==="F"))){const q=P.get(y);if(q.n)b.push(`<button type="button" class="btn g" data-nm="${esc(q.n)}"><span>${q.s==="F"?"Reprendre le nom de la mère :":q.s==="M"?"Reprendre le nom du père :":"Reprendre le nom du parent :"}</span> <span class="tx">${esc(q.n)}</span></button>`)}
  const l=p.n?enfantsSansNom(x):[];
  if(l.length)b.push(`<button type="button" class="btn g" data-o="nomenfants"><span>Donner ce nom à ses enfants sans nom :</span> <span class="tx">${esc(l.map(y=>prenom(P.get(y))).join(LG==="ar"?"، ":", "))}</span></button>`);
  return b.length?`<div class="acts" style="margin:0 0 10px">${b.join("")}</div>`:"";
}
async function nommerEnfants(b){
  const x=foyer,n=P.get(x).n,l=enfantsSansNom(x);
  if(!b.dataset.ok){b.dataset.ok=1;b.className="btn";b.innerHTML=`<span>Confirmer pour ${l.length} enfants :</span> <span class="tx">${esc(n)}</span>`;return}
  b.disabled=true;let fait=0,r="";
  try{for(const y of l){r=await rpc("arbre_modifier",{p_personne:y,p_champs:{nom:n}});fait++}}catch(e){erreur(e)}
  if(fait){try{await recharger();edite=false;if(vue==="arbre"){refaire(foyer);vFiche()}}catch(e){erreur(e);return}if(fait===l.length)dire(r==="publie"?"Noms enregistrés":"Envoyé pour validation")}
  else b.disabled=false;
}
/* ---- Nom de jeune fille et nom d'épouse ---- */
const mariee=p=>p.s==="F"&&(!!p.ne||conjointsDe(p.id).length>0);
function champEpouse(p,t){
  if(!D.lot10||!mariee(p))return"";
  const m=[...new Set(conjointsDe(p.id).sort((a,b)=>exU(a[0])-exU(b[0])).map(([,y])=>P.get(y).n).filter(Boolean))],pere=parents(p.id).map(y=>P.get(y)).find(q=>q.s==="M")?.n||"",b=[];
  const meme=(a,c)=>plat(a||"")===plat(c||"");
  if(!p.ne)for(const n of m)b.push(p.n&&meme(p.n,n)&&!meme(pere,n)
    ?`<button type="button" class="btn g" data-cible="ene" data-nm="${esc(p.n)}" data-pere="${esc(pere)}"><span class="tx">${esc(p.n)}</span> <span>est son nom d'épouse, pas son nom de jeune fille</span></button>`
    :`<button type="button" class="btn g" data-cible="ene" data-nm="${esc(n)}"><span>Reprendre le nom du mari :</span> <span class="tx">${esc(n)}</span></button>`);
  return t("ene","Nom d'épouse",p.ne)+(b.length?`<div class="acts" style="margin:0 0 10px">${b.join("")}</div>`:"");
}
