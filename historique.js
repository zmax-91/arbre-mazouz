// Lot 17 : qui a ajouté ou modifié les infos d'une fiche. Administrateurs seulement
const HTYPE={ajout:"Fiche créée",photo:"Photo ajoutée",photo_maj:"Photo modifiée",photo_suppr:"Photo supprimée",photo_tag:"Personnes identifiées sur une photo",anecdote:"Anecdote ajoutée",anecdote_maj:"Anecdote modifiée",anecdote_suppr:"Anecdote supprimée",audio:"Souvenir audio ajouté",audio_suppr:"Souvenir audio supprimé",lien:"Lien ajouté",retrait:"Lien retiré",fusion:"Doublon fusionné",suppression:"Fiche supprimée",tradition:"Recette ou tradition ajoutée",tradition_suppr:"Recette ou tradition supprimée"};
async function chargerHistorique(x){
  const jour=t=>new Date(t).toLocaleDateString(LOC,{day:"numeric",month:"long",...(new Date(t).getFullYear()===new Date().getFullYear()?{}:{year:"numeric"})});
  let l;try{l=await rpc("arbre_historique",{p_personne:x})}catch(e){if(e.message==="refus")erreur(e);return}
  const z=$("#hi");if(!z||z.dataset.x!==x)return;
  if(!l.length){z.innerHTML='<p class="mute">Aucun changement depuis l\'import d\'Ancestry</p>';return}
  const detail=i=>{const c=i.champs||{},k=Object.keys(c).filter(k=>CH[k]);
    if(i.type==="ajout")return`<p><span>Fiche créée</span>${k.length?` : ${k.map(k=>`<span>${CH[k]}</span>`).join(", ")}`:""}</p>`;
    if(i.type!=="fiche")return`<p>${HTYPE[i.type]||"Modification"}</p>`;
    return k.map(k=>`<p><span>${CH[k]} :</span> <s class="tx">${esc(val(k,i.avant))}</s> → <b class="tx">${esc(val(k,c))}</b></p>`).join("")+Object.keys(c.unions||{}).map(f=>`<p><span>Union :</span> <s>${STATUT[i.avant?.unions?.[f]]||"non précisé"}</s> → <b>${STATUT[c.unions[f]]||"non précisé"}</b></p>`).join("")};
  z.innerHTML=`<details><summary><span>Dernière mise à jour :</span> <b class="tx">${esc(l[0].auteur||"?")}</b>, <span class="tx">${jour(l[0].quand)}</span></summary>${l.map(i=>`<div class="hl"><p><b class="tx">${esc(i.auteur||"?")}</b> <span class="mute tx">${jour(i.quand)}</span>${i.par&&i.par!==i.auteur?` <span class="mute"><span>· validé par</span> <span class="tx">${esc(i.par)}</span></span>`:""}</p>${detail(i)}</div>`).join("")}</details>`;
}
