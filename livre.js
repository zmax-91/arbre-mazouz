// Lot 7 : livre de famille, mis en pages A4 dans l'appli puis enregistré en PDF par le navigateur
let livreRacine=null,livreOpt={titre:"",qui:"desc",album:true,anec:true,metier:true,mineurs:true,compact:false};
const aine=x=>{let y=x;for(let i=0;i<2;i++){const l=parents(y),p=l.find(z=>P.get(z).s==="M")||l[0];if(!p)break;y=p}return y};
function foyersDuLivre(){ // [{f, a, b, g}] : une entrée par union avec enfants, génération par génération
  const vus=new Set(),r=[];
  if(livreOpt.qui==="proche"){const S=autour(D.moi,2);for(const x of S)for(const f of famsP(x)){const F=FA.get(f);if(!vus.has(f)&&F.E.length&&F.P.every(y=>S.has(y))){vus.add(f);r.push({f,g:0})}}
    const prof=x=>{let n=0,l=[x];const q=new Set(l);while(l.length&&n<15){l=l.flatMap(parents).filter(y=>S.has(y)&&!q.has(y));l.forEach(y=>q.add(y));if(l.length)n++}return n};
    for(const e of r)e.g=Math.max(...FA.get(e.f).P.map(prof));const m=Math.min(...r.map(e=>e.g));r.forEach(e=>e.g+=1-m);r.sort((a,b)=>a.g-b.g)}
  else{let l=[livreRacine],g=1;const pris=new Set(l);while(l.length&&g<20){const s=[];for(const x of l)for(const f of famsP(x)){if(vus.has(f))continue;vus.add(f);const F=FA.get(f);if(F.E.length)r.push({f,g,a:x});for(const e of F.E)if(!pris.has(e)){pris.add(e);s.push(e)}}l=s;g++}}
  for(const e of r){const Q=[...FA.get(e.f).P].sort((a,b)=>(P.get(a).s==="F")-(P.get(b).s==="F"));if(e.a&&Q[0]!==e.a&&P.get(e.a).s===P.get(Q[0]).s)Q.reverse();e.a=Q[0];e.b=Q[1]||null}
  return r;
}
const cachee=p=>p.k||livreOpt.mineurs&&!p.m&&mineur(p);
function vLivre(){
  if(!P.has(livreRacine))livreRacine=aine(D.moi);if(!livreOpt.titre)livreOpt.titre=(LG==="ar"?"عائلة ":LG==="nl"?"De familie ":"La famille ")+(origine(D.moi)?.n||"Mazouz");
  const c=(k,t)=>`<label class="coche"><input type="checkbox" data-op="${k}" ${livreOpt[k]?"checked":""}> ${t}</label>`;
  page(`<div class="nonimp"><h1>Livre de famille</h1><label for="lt">Titre du livre</label><input class="inp" id="lt" maxlength="80" value="${esc(livreOpt.titre)}">
  <label for="lq">Quelle partie de la famille ?</label><select class="inp" id="lq"><option value="desc">Les descendants d'une personne</option><option value="proche">Ma famille proche</option></select>
  <div id="ld"><label for="lr">Descendants de</label><input class="inp" id="lr" type="search" autocomplete="off" value="${esc(nom(P.get(livreRacine)))}"><div id="lz" class="liste"></div></div>
  ${c("album","Photos des albums")}${c("anec","Anecdotes")}${c("metier","Métiers")}${c("mineurs","Moins de 18 ans : sans date ni photo")}${c("compact","Plusieurs foyers par page, pour économiser le papier")}
  <p class="mute">Langue du livre</p><div class="acts" style="margin-top:0">${boutonsLangue().replace(/data-lg/g,"data-ll")}</div>
  <p id="le" role="status"></p><div class="acts"><button class="btn" id="lg">Créer le livre</button><button class="btn" id="lp" hidden>Enregistrer en PDF ou imprimer</button></div><p class="mute" id="la" hidden>Dans la fenêtre d'impression, choisis « Enregistrer au format PDF », sans marges ni en-têtes.</p></div><div id="livre"></div>`);
  $("#lq").value=livreOpt.qui;
  const etat=()=>{$("#ld").hidden=livreOpt.qui!=="desc";const l=foyersDuLivre(),n=new Set(l.flatMap(e=>[...FA.get(e.f).P,...FA.get(e.f).E])).size;$("#le").innerHTML=l.length?`<span>${l.length} foyers</span> · <span>${n} personnes</span>`:"<span>Aucun foyer avec enfants : choisis une autre personne.</span>";$("#lg").disabled=!l.length;$("#lp").hidden=$("#la").hidden=true;$("#livre").innerHTML=""};
  $("#lt").oninput=e=>livreOpt.titre=e.target.value;$("#lq").onchange=e=>{livreOpt.qui=e.target.value;etat()};
  $("#lr").onfocus=e=>e.target.select();$("#lr").oninput=e=>{$("#lz").innerHTML=chercher(e.target.value).slice(0,6).map(p=>`<button class="p" data-lx="${esc(p.id)}"><b>${esc(nom(p))}</b><small>${esc(filiation(p.id))}</small></button>`).join("")};
  $("#lz").onclick=e=>{const b=e.target.closest("[data-lx]");if(!b)return;livreRacine=b.dataset.lx;$("#lr").value=nom(P.get(livreRacine));$("#lz").innerHTML="";etat()};
  document.querySelectorAll("[data-op]").forEach(i=>i.onchange=()=>{livreOpt[i.dataset.op]=i.checked;etat()});
  document.querySelectorAll("[data-ll]").forEach(b=>b.onclick=()=>{if(b.dataset.ll===(LG||"fr"))return;try{sessionStorage.setItem("arbre_livre","1")}catch{}choisirLangue(b.dataset.ll)});
  $("#lg").onclick=async()=>{$("#lg").disabled=true;$("#lp").hidden=$("#la").hidden=true;try{await fabriquer();if($("#lp"))$("#lp").hidden=$("#la").hidden=false}catch(e){if($("#livre"))$("#livre").innerHTML="";if(e.message!=="quitte")erreur(e)}if($("#lg"))$("#lg").disabled=false};
  $("#lp").onclick=()=>{const t=document.title;document.title=livreOpt.titre||"Livre de famille";formatPage("A4 portrait;margin:0");document.body.classList.add("livre");addEventListener("afterprint",()=>{document.title=t;document.body.classList.remove("livre")},{once:true});setTimeout(()=>print(),80)};
  etat();
}
async function fabriquer(){
  const L=foyersDuLivre(),ici=()=>{if(vue!=="livre"||!$("#livre"))throw new Error("quitte")},dis=t=>{ici();$("#le").textContent=t};
  const gens=new Set(L.flatMap(e=>[...FA.get(e.f).P,...FA.get(e.f).E]));if(livreOpt.qui==="desc")gens.add(livreRacine);
  // 1. photos, albums, anecdotes
  const aP=[...gens].filter(x=>{const p=P.get(x);return p.f&&!cachee(p)&&cachePh.get(x)?.v!==p.f});
  for(let i=0;i<aP.length;i+=40){dis(`Photos ${i} / ${aP.length}`);const l=aP.slice(i,i+40),r=await rpc("arbre_photos",{p_ids:l});for(const x of l)cachePh.set(x,{v:P.get(x).f,i:imgOk(r[x])})}
  const A=new Map(),G=new Map(),pagePar=new Set(L.flatMap(e=>[e.a,e.b].filter(Boolean)));let n=0;
  if(livreOpt.anec)for(const x of gens){const p=P.get(x);if(p.a&&!cachee(p)){dis(`Anecdotes ${++n}`);A.set(x,(await rpc("arbre_anecdotes",{p_personne:x})).filter(a=>a.etat==="publie"&&!a.prive).reverse())}}
  if(livreOpt.album){n=0;const pris=new Set();for(const e of L){const c=[];for(const x of[e.a,e.b,...FA.get(e.f).E.filter(y=>!pagePar.has(y))].filter(Boolean)){const p=P.get(x);if(!p.fn||cachee(p))continue;
        for(const i of await rpc("arbre_album",{p_personne:x})){if(!i.g||pris.has(i.id)||[i.de,...(i.avec||[])].some(y=>P.has(y)&&cachee(P.get(y))))continue;if((p.f||"").split(",")[0]===String(i.id)&&!(i.avec||[]).length)continue;c.push({...i,x})}}
      const l=c.sort((a,b)=>(b.avec?.length||0)-(a.avec?.length||0)).slice(0,4);for(const i of l)pris.add(i.id);
      for(const i of l){dis(`Photos des albums ${++n}`);try{i.u=await grande(i.id)}catch(z){if(z.message==="refus")throw z}}G.set(e.f,l.filter(i=>i.u))}}
  // 2. mise en pages : chaque bloc est mesuré, puis passe à la page suivante s'il ne tient pas
  ici();const Z=$("#livre");Z.innerHTML="";Z.style.zoom=1;Z.className="mes";const pages=[],ou=new Map(),pgF=new Map(),note=x=>{if(!ou.has(x))ou.set(x,new Set());ou.get(x).add(pages.length)};let cor=null,titreC="";
  const feuille=(t,cls="")=>{const d=document.createElement("section");d.className="fe "+cls;d.innerHTML=`<header>${t}</header><div class="co"></div><footer dir="ltr"></footer>`;Z.append(d);traduire(d);pages.push(d);cor=d.querySelector(".co");titreC=t;return d};
  const bloc=(h,cl="")=>{const d=document.createElement("div");d.className=cl;d.innerHTML=h;traduire(d);return d};
  const pose=(d,suite)=>{cor.append(d);if(cor.scrollHeight>cor.clientHeight+1&&cor.children.length>1){d.remove();feuille(suite??titreC);cor.append(d);return true}return false};
  const ph=x=>{const p=P.get(x);return cachee(p)?`<i class="av">${SILH}</i>`:`<i class="av">${image(x)}</i>`},pg=f=>`<span class="pg" data-pg="${esc(f)}">p. 000</span>`;
  const foyer1=x=>famsP(x).find(f=>L.some(e=>e.f===f)),ne=p=>cachee(p)?"":vie(p);
  // couverture
  const r=livreOpt.qui==="desc"?livreRacine:D.moi,cj=livreOpt.qui==="desc"?conjointsDe(r).map(e=>e[1]).slice(0,1):[];
  feuille("","couv");cor.innerHTML=`<div class="cph">${[r,...cj].map(ph).join("")}</div><h1 class="tx">${esc(livreOpt.titre||"Livre de famille")}</h1><p>${livreOpt.qui==="desc"?`<span>Descendants ${esc(de(nom(P.get(r))))}</span>`:"<span>Ma famille proche</span>"}</p><p class="an2">${new Date().getFullYear()}</p>`;traduire(cor);
  // arbre simplifié, qui sert aussi de sommaire
  feuille("<span>L'arbre en bref</span>");pose(bloc("<h2>L'arbre en bref</h2>"));
  const ligne=(x,niv,f)=>{const p=P.get(x),F=f&&FA.get(f),o=F?.P.find(y=>y!==x),a=cachee(p)?"":[an(p.b,p.bb),p.m?an(p.d,p.db)||"?":""].filter(Boolean).join(" – ");note(x);if(o)note(o);
    pose(bloc(`<span class="nm"><b>${esc(nom(p))}</b>${o?` <span class="et">&amp; ${esc(nom(P.get(o)))}</span>`:""}</span>${a?`<small dir="ltr">${a}</small>`:""}${f&&L.some(e=>e.f===f)?"<i></i>"+pg(f):""}`,"li"));cor.lastElementChild.style.paddingInlineStart=Math.min(niv,9)*6+"mm"};
  if(livreOpt.qui==="desc"){const vu=new Set(),desc=(x,niv)=>{const fs=famsP(x);if(vu.has(x)){return}vu.add(x);if(!fs.length){ligne(x,niv,null);return}for(const f of fs){ligne(x,niv,f);for(const e of FA.get(f).E)desc(e,niv+1)}};desc(livreRacine,0)}
  else for(const e of L)ligne(e.a,e.g-1,e.f);
  // foyers
  let g0=0,k=0;
  for(const e of L){
    if(++k%12===0){dis(`Mise en pages ${k} / ${L.length}`);await new Promise(o=>setTimeout(o))}
    const F=FA.get(e.f),t=`<span>Génération ${e.g}</span>`,ts=t+` · <span class="tx">${[e.a,e.b].filter(Boolean).map(x=>esc(nom(P.get(x)))).join(" &amp; ")}</span>`;if(!livreOpt.compact||g0!==e.g||!cor)feuille(t);g0=e.g;
    const par=x=>{const p=P.get(x),o=parents(x),fo=famsE(x).find(f=>L.some(z=>z.f===f));return`<div class="pa" style="--fa:${couleur(x)||"#C3D5E8"}">${ph(x)}<div><h3>${esc(nom(p))}</h3>${p.pa&&LG!=="ar"?`<p dir="rtl" lang="ar" class="tx">${esc(p.pa)}</p>`:""}${dua(p)?`${duaImg(p,"duag")}`:""}${p.ne?`<p><span>Nom d'épouse :</span> <span class="tx">${esc(p.ne)}</span></p>`:""}${cachee(p)?"":`${p.b||p.bb?`<p>${esc(vie({...p,m:false}))}</p>`:""}${lieuN(p)?`<p class="tx">${esc(lieuN(p))}</p>`:""}${p.m&&(date(p.d,p.db)||p.dl)?`<p><span>Décès :</span> ${esc(date(p.d,p.db)||"")}${p.dl?` · <span class="tx">${esc(p.dl)}</span>`:""}</p>`:""}${livreOpt.metier&&p.mt?`<p class="tx">${esc(p.mt)}</p>`:""}`}${o.length?`<p class="fi"><span>${p.s==="F"?"fille":p.s==="M"?"fils":"enfant"} ${esc(de(o.map(y=>nom(P.get(y))).join(" et ")))}</span>${fo?` · ${pg(fo)}`:""}</p>`:""}</div></div>`};
    const tete=bloc(`<h2>${[e.a,e.b].filter(Boolean).map(x=>`<span class="tx">${esc(nom(P.get(x)))}</span>`).join(" &amp; ")}</h2><div class="pas">${[e.a,e.b].filter(Boolean).map(par).join("")}</div>`,"foy");
    pose(tete,t);pgF.set(e.f,pages.length);[e.a,e.b].filter(Boolean).forEach(note);
    const E=F.E,kid=x=>{const p=P.get(x),f=foyer1(x),cs=conjointsDe(x).map(c=>nom(P.get(c[1])));return`<div class="ki" style="--fa:${couleur(x)||"#C3D5E8"}">${ph(x)}<div><b>${esc(nom(p))}</b>${ne(p)?`<p>${esc(ne(p))}</p>`:""}${cs.length?`<p><span>avec ${esc(cs.join(", "))}</span></p>`:""}${f?`<p>${pg(f)}</p>`:""}</div></div>`};
    for(let i=0;i<E.length;i+=2){const d=bloc((i?"":`<h4><span>Enfants</span> (${E.length})</h4>`)+`<div class="kis">${E.slice(i,i+2).map(kid).join("")}</div>`);pose(d,ts);E.slice(i,i+2).forEach(note)}
    const ph2=G.get(e.f)||[];for(let i=0;i<ph2.length;i+=2)pose(bloc(`<div class="phs">${ph2.slice(i,i+2).map(q=>`<figure><img src="${esc(q.u)}" alt=""><figcaption>${[[q.de,...(q.avec||[])].filter(y=>P.has(y)).map(y=>nom(P.get(y))).join(", "),date(q.date),q.legende].filter(Boolean).map(s=>`<span class="tx">${esc(s)}</span>`).join(" · ")}</figcaption></figure>`).join("")}</div>`),ts);
    const ax=[e.a,e.b,...E.filter(y=>!foyer1(y))].filter(Boolean).flatMap(x=>{const l=pgF.get("an"+x)?[]:A.get(x)||[];pgF.set("an"+x,1);return l.map(a=>({...a,x}))});
    ax.forEach((a,i)=>pose(bloc((i?"":"<h4><span>Anecdotes</span></h4>")+`<blockquote><p class="tx">${esc(a.texte)}</p><footer><span class="tx">${esc(nom(P.get(a.x)))}</span> — <span class="tx">${esc(a.auteur||"?")}</span></footer></blockquote>`),ts));
  }
  // index
  feuille("<span>Index des noms</span>","ind");const noms=[...ou.keys()].map(x=>({x,p:P.get(x)})).sort((a,b)=>plat(a.p.n||"~").localeCompare(plat(b.p.n||"~"))||plat(pn(a.p)).localeCompare(plat(pn(b.p))));cor.append(bloc("<h2>Index des noms</h2>"));
  let col=null;const colonnes=()=>{const c=document.createElement("div");c.className="cols";cor.append(c);const h=cor.clientHeight-(c.offsetTop)-6;c.innerHTML="<div></div><div></div><div></div>";[...c.children].forEach(z=>z.style.height=h+"px");col=0;return c};let C=colonnes();
  for(const{x,p}of noms){const d=bloc(`<span class="tx">${esc([p.n,pn(p)].filter(Boolean).join(" ")||"?")}</span> <b dir="ltr">${[...ou.get(x)].join(", ")}</b>`,"ix");C.children[col].append(d);if(C.children[col].scrollHeight>C.children[col].clientHeight+1){d.remove();if(++col>2){feuille("<span>Index des noms</span>","ind");C=colonnes()}C.children[col].append(d)}}
  // numéros de pages et renvois
  pages.forEach((d,i)=>{if(i)d.lastElementChild.textContent=i+1});Z.querySelectorAll("[data-pg]").forEach(s=>{const q=pgF.get(s.dataset.pg);s.textContent=q?"p. "+q:"";traduire(s)});
  await Promise.all([...Z.querySelectorAll("img")].map(i=>i.decode?.().catch(()=>{})));ici();
  Z.className="";Z.style.zoom=Math.min(1,($(".page").clientWidth-28)/794);
  $("#le").innerHTML=`<span>Livre prêt : ${pages.length} pages</span>`;
}
function formatPage(f){let s=$("#pst");if(!s){s=document.createElement("style");s.id="pst";document.head.append(s)}s.textContent="@page{size:"+f+"}"}
