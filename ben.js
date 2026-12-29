// « Ben … » / « Bent … » : fils de, fille de. Surtout pour les anciens, dans sa propre case
const BEN=/^(ben|bin|ibn|bent|bint|o|ou|u|بن|ابن|بنت)[\s.]+/i;
const benDe=p=>!p.fd?"":LG==="ar"?p.fd.replace(BEN,(_,m)=>(/^(bent|bint|بنت)$/i.test(m)?"بنت":/^(ben|bin|ibn|بن|ابن)$/i.test(m)?"بن":m)+" "):p.fd;
// « Allal » seul devient « Ben Allal » ou « Bent Allal » selon le sexe
const benNet=(v,s)=>{v=cp1(v.replace(/\s+/g," ").trim());return!v||BEN.test(v)?v:(s==="F"?"Bent ":"Ben ")+v};
// Ancien : né avant 1950, ou sans date mais parent d'un ancien, ou d'un enfant né avant 1975
function ancien(p,n=0){const a=+an(p.b,p.bb)||0;if(a)return a<1950;if(p.k||n>6)return false;
  return enfantsDe(p.id).some(y=>{const q=P.get(y),b=+an(q.b,q.bb)||0;return b?b<1975:ancien(q,n+1)})||conjointsDe(p.id).some(([,y])=>{const b=+an(P.get(y).b,P.get(y).bb)||0;return b&&b<1950})}
const pereDe=x=>{const y=parents(x).find(y=>P.get(y).s==="M");return y&&!sansNom(P.get(y))?P.get(y).p.split(/\s+(?:ben|bin|ibn|bent|bint|o|ou|بن|ابن)[\s.]+/i)[0].trim():""};
function champBen(p,visible){
  if(!D.lot18)return"";const pe=p?pereDe(p.id):"",f=p?.s==="F",m=f?["Bent"]:p?.s==="M"?["Ben","O"]:["Ben","Bent"];
  const v=visible??(!!p.fd||ancien(p));
  return`<div class="pl benz"><button type="button" class="lib" data-bnv ${v?"hidden":""}>Ajouter Ben / Bent (fils de, fille de)</button><div ${v?"":"hidden"}><label for="efd">${f?"Fille de (Bent)":p?.s==="M"?"Fils de (Ben)":"Fils de, fille de (Ben / Bent)"}</label><div class="benl"><input class="inp" id="efd" maxlength="120" autocomplete="off" placeholder="${f?"Bent Allal":"Ben Allal"}" value="${esc(p?.fd)}">${pe?m.map(k=>`<button type="button" class="btn g tx" data-bn="${esc(k+" "+pe)}">${esc(k+" "+pe)}</button>`).join(""):""}</div></div></div>`;
}
document.addEventListener("click",e=>{const o=e.target.closest("[data-bnv]"),b=e.target.closest("[data-bn]");
  if(o){o.hidden=true;o.nextElementSibling.hidden=false;$("#efd").focus()}else if(b)$("#efd").value=b.dataset.bn});
