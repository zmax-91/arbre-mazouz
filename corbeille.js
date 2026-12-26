// Corbeille : supprimer avec confirmation, réintégrer, vider
function confirmerSuppression(x){
  const p=P.get(x),d=boite(),en=enfantsDe(x).length,k=plat(tous(p)),dbl=[...P.values()].filter(q=>q.id!==x&&p.p&&p.n&&plat(tous(q))===k).slice(0,4);
  d.innerHTML=`<div class="vt"><b>Mettre cette fiche à la corbeille ?</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div>${carte(x).replace("<button","<div").replace("</button>","</div>").replace(/ data-p="[^"]*"/,"")}
  <p>Elle disparaît de l'arbre, avec ses photos et ses anecdotes. Tu pourras la réintégrer tant que la corbeille n'est pas vidée.</p>${en?"<p>Ses enfants restent dans l'arbre.</p>":""}
  ${dbl.length?`<div class="bloc res"><p style="font-size:16px"><b>C'est un doublon ?</b></p><p style="font-size:16px">Fusionner garde les liens, les photos et les infos des deux fiches.</p><div class="liste">${dbl.map(q=>`<button class="p" data-fu="${esc(q.id)}"><b>${esc(nom(q))}</b><small>${esc(filiation(q.id)||"sans autre info")}</small></button>`).join("")}</div><p class="mute">Touche la fiche à garder : celle-ci sera fusionnée dedans.</p></div>`:""}
  <div class="acts"><button class="btn sup" id="csu">Mettre à la corbeille</button><button class="btn g" data-fx>Annuler</button></div>`;
  const suite=[...parents(x),...conjointsDe(x).map(e=>e[1]),...enfantsDe(x),D.moi][0];
  $("#csu").onclick=async e=>{await agir(e.target,"suppression",x,{},"Fiche mise à la corbeille",suite);if(!P.has(x))fermerVis()};
  d.querySelectorAll("[data-fu]").forEach(b=>b.onclick=async()=>{if(!b.dataset.ok){b.dataset.ok=1;b.querySelector("small").textContent="Touche encore pour fusionner dans cette fiche";return}
    await agir(b,"fusion",b.dataset.fu,{autre:x},"Doublon fusionné",b.dataset.fu);if(!P.has(x))fermerVis()});
}
async function vCorbeille(){
  if(D.role!=="admin"){aller("arbre");return}
  page('<h1>Corbeille</h1><p class="mute">Les fiches supprimées ou fusionnées attendent ici. Tu peux les réintégrer tant que la corbeille n\'est pas vidée.</p><div id="res" class="liste"><p>Chargement…</p></div>');
  try{const l=await rpc("arbre_corbeille",{});if(vue!=="corbeille")return;
    $("#res").innerHTML=l.length?l.map(i=>`<div class="bloc"><b>${esc([i.prenom,i.nom].filter(Boolean).join(" ")||"Sans nom")}</b><p class="mute">${i.naissance||i.naissance_brut?`<span>${esc(vie({s:i.sexe,b:i.naissance,bb:i.naissance_brut}))}</span> · `:""}<span>${i.type==="fusion"?"fusionnée avec "+esc(i.garde):"supprimée"}</span> · <span>Par ${esc(i.auteur||"?")}, le ${new Date(i.quand).toLocaleDateString(LOC)}</span></p><div class="acts"><button class="btn g" data-re="${Number(i.demande)}">Réintégrer</button>${D.chef?`<button class="btn g sup" data-de="${esc(i.id)}">Supprimer définitivement</button>`:""}</div></div>`).join("")+(D.chef?`<div class="acts"><button class="btn sup" id="cvi">Vider la corbeille</button></div>`:""):"<p>La corbeille est vide.</p>";
    const z=$("#res");z.onclick=async e=>{const r=e.target.closest("[data-re]"),s=e.target.closest("[data-de]");
      if(r){r.disabled=true;try{await rpc("arbre_traiter",{p_id:+r.dataset.re,p_action:"annuler"});await recharger();majArbre();vCorbeille();dire("Fiche réintégrée dans l'arbre")}catch(x){r.disabled=false;erreur(x)}}
      if(s)definitif([l.find(i=>i.id===s.dataset.de)],s.dataset.de)};
    if($("#cvi"))$("#cvi").onclick=()=>definitif(l,null)}
  catch(e){erreur(e)}
}
function definitif(l,x){
  const d=boite();
  d.innerHTML=`<div class="vt"><b>${x?"Supprimer définitivement ?":"Vider la corbeille ?"}</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><ul class="tx" style="margin:0;padding-inline-start:20px;max-height:40vh;overflow:auto">${l.map(i=>`<li>${esc([i.prenom,i.nom].filter(Boolean).join(" ")||"?")}</li>`).join("")}</ul>
  <p><b>Impossible de revenir en arrière ensuite.</b></p><p>Les photos et anecdotes de ces fiches seront effacées aussi.</p><div class="acts"><button class="btn sup" id="cde">Supprimer définitivement</button><button class="btn g" data-fx>Annuler</button></div>`;
  $("#cde").onclick=async e=>{e.target.disabled=true;try{if(x)await rpc("arbre_vider",{p_personne:x});else for(const i of l)await rpc("arbre_vider",{p_personne:i.id});fermerVis();await recharger();if(vue==="corbeille")vCorbeille();dire(x?"Fiche supprimée définitivement":"Corbeille vidée")}catch(z){fermerVis();erreur(z)}};
}
