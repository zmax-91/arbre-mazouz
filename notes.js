// Lot 19 : notes personnelles, en rouge, fermées par défaut. Lues par leur auteur seul, sauf accès donné
const aNote=x=>!!D.notes?.includes(x);
const boutonNote=x=>D.lot19&&!AP&&(D.chef||aNote(x))?`<button class="btn nb ${aNote(x)?"a":""}" data-note="${esc(x)}" aria-expanded="false">🔒 <span>Note</span></button>`:"";
document.addEventListener("click",e=>{const b=e.target.closest("[data-note]");if(!b)return;const z=$("#note");if(!z)return;
  if(z.innerHTML){z.innerHTML="";b.setAttribute("aria-expanded",false)}else{b.setAttribute("aria-expanded",true);lireNote(b.dataset.note)}});
async function lireNote(x){
  let r;try{r=await rpc("arbre_note",{p_personne:x})}catch(e){erreur(e);return}
  const z=$("#note");if(!z||z.dataset.x!==x)return;const m=r.mienne,jour=t=>new Date(t).toLocaleDateString(LOC),noms=(m?.acces||[]).filter(y=>P.has(y)).map(y=>prenom(P.get(y)));
  z.innerHTML=r.recues.map(n=>`<div class="nr"><p class="nt"><span>🔒 <span>Note partagée avec toi par</span> <b class="tx">${esc(n.de||"?")}</b></span></p><p class="tx">${esc(n.texte)}</p></div>`).join("")+(!D.chef?"":m?`<div class="nr"><p class="nt ${noms.length?"pa":""}">${noms.length?`👥 <span>Visible par toi et</span> <b class="tx">${esc(noms.join(", "))}</b>`:"🔒 <b>Toi seul peux lire cette note</b>"}</p><p class="tx nx">${esc(m.texte)}</p><p class="mute tx">${jour(m.maj)}</p><div class="acts"><button class="btn g" data-nk="mod">Modifier</button><button class="btn g" data-nk="acc">Donner accès</button><button class="btn g" data-nk="sup">Supprimer</button></div></div>`:"");
  if(D.chef&&!m)ecrireNote(x,"");
  z.onclick=async e=>{const b=e.target.closest("[data-nk]");if(!b)return;const k=b.dataset.nk;
    if(k==="mod")ecrireNote(x,m.texte,noms);else if(k==="acc")accesNote(x);
    else if(k==="sup"){if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Confirmer ?";return}garderNote(x,"",b)}};
}
function ecrireNote(x,t,noms=[]){
  const z=$("#note");z.innerHTML=`<form class="nr"><p class="nt ${noms.length?"pa":""}">${noms.length?`👥 <span>Visible par toi et</span> <b class="tx">${esc(noms.join(", "))}</b>`:"🔒 <b>Toi seul pourras lire cette note</b>"}</p><textarea class="inp" id="ntx" rows="4" maxlength="5000" aria-label="Note personnelle">${esc(t)}</textarea><div class="acts"><button class="btn" id="ntk">Enregistrer</button><button type="button" class="btn g" id="nta">Annuler</button></div></form>`;
  $("#ntx").focus();$("#nta").onclick=()=>{if(t)lireNote(x);else z.innerHTML=""};
  z.querySelector("form").onsubmit=e=>{e.preventDefault();garderNote(x,$("#ntx").value,$("#ntk"))};
}
async function garderNote(x,t,b){
  b.disabled=true;try{await rpc("arbre_note_maj",{p_personne:x,p_texte:t})}catch(e){b.disabled=false;erreur(e);return}
  D.notes=(D.notes||[]).filter(y=>y!==x);if(t.trim())D.notes.push(x);if(vue==="arbre"&&dessin)dessiner();
  document.querySelector(`[data-note="${CSS.escape(x)}"]`)?.classList.toggle("a",aNote(x));dire(t.trim()?"Note enregistrée":"Note supprimée");
  if($("#note")?.dataset.x===x){if(t.trim())lireNote(x);else $("#note").innerHTML=""}
}
async function accesNote(x){
  let l;try{l=await rpc("arbre_note_acces",{p_personne:x})}catch(e){erreur(e);return}
  const g=new Map();for(const i of l)if(P.has(i.personne)){const q=g.get(i.personne)||{ids:[],a:false,voit:false,admin:false};q.ids.push(i.id);q.a||=i.a;q.voit||=i.voit;q.admin||=i.admin;g.set(i.personne,q)}
  const L=[...g].sort((a,b)=>b[1].a-a[1].a||nom(P.get(a[0])).localeCompare(nom(P.get(b[0])),"fr")),d=boite();
  d.innerHTML=`<div class="vt"><b>Donner accès à cette note</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><p>Personne n'est coché : toi seul peux la lire. Ceux que tu coches pourront la lire, sans la modifier.</p><div class="bg">${L.map(([y,q])=>`<label class="coche"><input type="checkbox" value="${esc(y)}" ${q.a?"checked":""} ${q.voit||q.a?"":"disabled"}> <span><span class="tx">${esc(nom(P.get(y)))}</span>${q.admin?' <small class="mute">administrateur</small>':""}${q.voit?"":' <small class="mute">ne voit pas cette fiche</small>'}</span></label>`).join("")||"<p>Aucun invité pour l'instant.</p>"}</div><div class="acts" style="position:sticky;bottom:-12px;background:var(--card);padding:8px 0"><button class="btn" id="nak">Enregistrer</button><button class="btn g" data-fx>Annuler</button></div>`;
  $("#nak").onclick=async e=>{const ids=[...d.querySelectorAll("input:checked")].flatMap(i=>g.get(i.value).ids);e.target.disabled=true;
    try{await rpc("arbre_note_acces",{p_personne:x,p_ids:ids});fermerVis();lireNote(x);dire(ids.length?"Accès enregistré":"Toi seul peux lire cette note")}catch(z){e.target.disabled=false;erreur(z)}};
}
// Export de toutes mes notes dans un fichier texte lisible partout
document.addEventListener("click",async e=>{const b=e.target.closest("[data-nexp]");if(!b)return;b.disabled=true;
  try{const l=await rpc("arbre_notes",{});if(!l.length){dire("Aucune note pour l'instant");return}
    const j=t=>new Date(t).toLocaleDateString("fr-FR"),t=["MES NOTES PERSONNELLES - ARBRE MAZOUZ","Export du "+j(Date.now())+" : "+l.length+" note"+(l.length>1?"s":""),"Fichier privé : à garder pour toi",""].concat(l.flatMap(n=>["----------------------------------------",n.nom||"Sans nom",[n.naissance?"Naissance : "+date(n.naissance):"","Note du "+j(n.maj),n.acces.length?"Visible aussi par : "+n.acces.join(", "):"Visible par toi seul",n.corbeille?"Fiche dans la corbeille":""].filter(Boolean).join(" | "),"",n.texte,""])).join("\n").replace(/\r?\n/g,"\r\n");
    telecharger(new Blob(["\ufeff"+t],{type:"text/plain;charset=utf-8"}),"mes-notes-arbre-"+new Date().toISOString().slice(0,10)+".txt");dire("Notes exportées")}
  catch(z){erreur(z)}finally{b.disabled=false}});
