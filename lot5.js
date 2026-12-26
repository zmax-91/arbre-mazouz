// Lot 5 : coordonnées, parenté, calendrier, nouveautés, choix de la langue
/* ---- Langue ---- */
// Drapeaux dessinés : Windows n'affiche pas les drapeaux des émojis
const DRAP={fr:'<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#0055A4" d="M0 0h10v20H0z"/><path fill="#EF4135" d="M20 0h10v20H20z"/>',ar:'<path fill="#C1272D" d="M0 0h30v20H0z"/><path fill="none" stroke="#006233" stroke-width="1.3" stroke-linejoin="miter" d="M15 4.200 18.410 14.690 9.480 8.210H20.520L11.590 14.690z"/>',nl:'<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#AE1C28" d="M0 0h30v6.670H0z"/><path fill="#21468B" d="M0 13.330h30V20H0z"/>'};
const drap=k=>`<svg class="dr" viewBox="0 0 30 20" aria-hidden="true">${DRAP[k]}</svg>`;
const drapeaux=()=>`<div class="drs" role="group" aria-label="Langue">${["fr","nl","ar"].map(k=>`<button data-lg="${k}" lang="${k}" title="${LANGUES[k]}" aria-label="${LANGUES[k]}" aria-pressed="${k===(LG||"fr")}">${drap(k)}</button>`).join("")}</div>`;
const boutonsLangue=()=>Object.entries(LANGUES).map(([k,v])=>`<button class="btn ${k===(LG||"fr")?"":"g"}" data-lg="${k}" lang="${k}">${drap(k)}${v}</button>`).join("");
function demanderLangue(){const d=boite();d.innerHTML=`<div class="vt"><b>Langue · اللغة · Taal</b>${LG?'<button data-fx class="btn g" aria-label="Fermer">✕</button>':""}</div><div class="liste">${boutonsLangue()}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-lg]");if(b)choisirLangue(b.dataset.lg)});

/* ---- Coordonnées ---- */
const PAYS=[["+33","France"],["+212","Maroc"],["+31","Pays-Bas"],["+32","Belgique"],["+49","Allemagne"],["+34","Espagne"],["","Autre (tape + et l'indicatif)"]];
const mineur=p=>{const a=an(p.b,p.bb);return a?new Date().getFullYear()-a<=18&&(p.b?.length!==10||new Date(p.b.replace(/^\d+/,a=>+a+18))>new Date()):false};
async function chargerContact(x){
  const z=$("#cont");if(!z)return;
  try{const c=await rpc("arbre_contact",{p_personne:x});const q=$("#cont");if(!q||q.dataset.x!==x)return;
    const l=[];if(c?.tel)l.push(`<a class="btn g" href="tel:${esc(c.tel)}">Appeler</a><a class="btn g" href="https://wa.me/${esc(c.tel.slice(1))}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`);if(c?.email)l.push(`<a class="btn g" href="mailto:${esc(encodeURIComponent(c.email).replace("%40","@"))}">E-mail</a>`);
    q.innerHTML=(c?`<p dir="ltr" style="margin:4px 0;overflow-wrap:anywhere">${[c.tel,c.email].filter(Boolean).map(esc).join("<br>")}</p>`:"")+`<div class="acts">${l.join("")}${x===D.moi?`<button class="btn g" data-o="contact">${c?"Modifier":"Remplir mes coordonnées"}</button>`:""}</div>`}
  catch(e){if(e.message==="refus")erreur(e);else if($("#cont"))$("#cont").innerHTML=""}
}
async function vContact(f){
  f.innerHTML='<p>Chargement…</p>';let c;try{c=await rpc("arbre_contact",{p_personne:D.moi})||{}}catch(e){edite=false;vFiche();erreur(e);return}
  if(edite!=="contact")return;const px=PAYS.find(p=>p[0]&&c.tel?.startsWith(p[0]))||(c.tel?PAYS[6]:PAYS[LG==="nl"?2:LG==="ar"?1:0]),su=!an(P.get(D.moi).b,P.get(D.moi).bb);
  f.innerHTML=`<h1>Mes coordonnées</h1><form><label for="ce">E-mail</label><input class="inp" id="ce" type="email" dir="ltr" autocomplete="email" maxlength="150" value="${esc(c.email)}">
  <label for="cp">Pays</label><select class="inp" id="cp">${PAYS.map(([v,t])=>`<option value="${v}" ${v===px[0]?"selected":""}>${t}</option>`).join("")}</select>
  <label for="ct">Téléphone</label><input class="inp" id="ct" type="tel" dir="ltr" autocomplete="tel" maxlength="25" value="${esc(c.tel?(px[0]?"0"+c.tel.slice(px[0].length):c.tel):"")}">
  <label for="cv2">Qui peut les voir ?</label><select class="inp" id="cv2"><option value="proches">Ma famille proche seulement</option><option value="tous">Toute la famille invitée</option><option value="moi">Personne d'autre que moi</option></select>
  ${su?'<label class="coche"><input type="checkbox" id="ca"> J\'ai 18 ans ou plus</label>':""}<p class="mute">Vide les deux cases pour tout effacer.</p><div class="acts"><button class="btn">Enregistrer</button><button type="button" class="btn g" data-o="abandon">Annuler</button></div></form>`;
  $("#cv2").value=c.visible||"proches";
  f.querySelector("form").onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector(".btn"),em=$("#ce").value.trim();let t=$("#ct").value.replace(/[^\d+]/g,"").replace(/^00/,"+");if(t&&!t.startsWith("+"))t=$("#cp").value?$("#cp").value+t.replace(/^0/,""):"x";
    if(t&&!/^\+[1-9]\d{6,14}$/.test(t)){dire("Indique ton e-mail ou ton numéro complet");return}
    b.disabled=true;try{const r=await rpc("arbre_contact_maj",{p_email:em,p_tel:t,p_visible:$("#cv2").value,p_adulte:!!$("#ca")?.checked});edite=false;await recharger();vFiche();dire(r==="efface"?"Coordonnées effacées":"Coordonnées enregistrées")}catch(z){b.disabled=false;erreur(z)}};
}

/* ---- Comment on est liés ? ---- */
let paA=null,paB=null;
function chemin(a,b){ // plus court chemin ; les liens du sang passent avant les mariages
  const D2=new Map([[a,0]]),av=new Map(),fait=new Set(),q=[a];
  while(q.length){q.sort((x,y)=>D2.get(y)-D2.get(x));const x=q.pop();if(fait.has(x))continue;fait.add(x);if(x===b)break;
    for(const[l,c]of[[parents(x),2],[enfantsDe(x),2],[conjointsDe(x).map(e=>e[1]),3]])for(const y of l){const d=D2.get(x)+c;if(!fait.has(y)&&d<(D2.get(y)??1e9)){D2.set(y,d);av.set(y,x);q.push(y)}}}
  if(!fait.has(b))return[];const r=[b];while(r[0]!==a)r.unshift(av.get(r[0]));return r;
}
function vParente(){
  paA=P.has(paA)?paA:D.moi;if(!P.has(paB))paB=null;
  const choix=(k,t)=>`<div><label for="q${k}" class="mute">${t}</label><input class="inp" id="q${k}" type="search" autocomplete="off" placeholder="Chercher une personne"><div id="r${k}" class="liste"></div></div>`;
  page(`<h1>Comment on est liés ?</h1><p class="mute">Choisis deux personnes : l'appli montre le chemin entre elles.</p>${choix("A","Première personne")}${choix("B","Deuxième personne")}<div id="che" style="margin-top:14px"></div>`);
  for(const k of["A","B"]){const q=$("#q"+k),z=$("#r"+k),v=()=>k==="A"?paA:paB;if(v())q.value=nom(P.get(v()));
    q.onfocus=()=>q.select();
    q.oninput=()=>{const l=chercher(q.value).slice(0,6);z.innerHTML=l.map(p=>`<button class="p" data-pk="${esc(p.id)}"><b>${esc(nom(p))}</b><small>${esc(filiation(p.id))}</small></button>`).join("")};
    z.onclick=e=>{const b=e.target.closest("[data-pk]");if(!b)return;if(k==="A")paA=b.dataset.pk;else paB=b.dataset.pk;vParente()}}
  const z=$("#che");if(!paB)return;if(paA===paB){z.innerHTML="<p>C'est la même personne.</p>";return}
  const l=chemin(paA,paB);if(!l.length){z.innerHTML="<p>Aucun chemin trouvé entre ces deux personnes.</p>";return}
  const li=lienAff(paA,paB);
  z.innerHTML=(li?`<div class="bloc res"><b>${esc(nom(P.get(paB)))}</b><p>${esc(li)}</p></div>`:"")+l.map((x,i)=>(i?`<div class="fl"><span>${esc(lienAff(l[i-1],x))}</span></div>`:"")+carte(x)).join("")+`<div class="acts"><button class="btn" id="vch">Voir ce chemin dans l'arbre</button></div>`;
  $("#vch").onclick=()=>{sansConj=seuleFratrie=false;caches.clear();majConj();centrerSur(paA);l.forEach(deplier);foyer=paB;ficheOuverte=false;vue="arbre";dessin=null;noter(vue,paB);app.className="";chemMarque=new Set(l);racine=paA;calcul();vArbre2()};
}
let chemMarque=null;
function vArbre2(){onglets();vArbre();cadrer(dessin.cartes.filter(c=>chemMarque.has(c.id)))}
const chercher=t=>{const m=plat(t).split(/\s+/).filter(Boolean);return m.length?[...P.values()].filter(p=>{const n=plat(tous(p));return m.every(w=>n.includes(w))}).sort((a,b)=>plat(b.p).startsWith(m[0])-plat(a.p).startsWith(m[0])||nom(a).localeCompare(nom(b),"fr")):[]};

/* ---- Anniversaires dans le calendrier ---- */
function calendrier(l){
  const e=s=>String(s).replace(/([\\,;])/g,"\\$1").replace(/\n/g,"\\n"),plie=s=>{const o=[];let c="";for(const x of s){if(new TextEncoder().encode(c+x).length>72){o.push(c);c=" "+x}else c+=x}o.push(c);return o.join("\r\n")},t=new Date().toISOString().replace(/[-:]|\.\d+/g,"");
  const r=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Arbre Mazouz//FR","CALSCALE:GREGORIAN"];
  for(const p of l){const d=p.b.replace(/-/g,""),ti=LG==="ar"?"عيد ميلاد "+nom(p):LG==="nl"?"Verjaardag van "+nom(p):"Anniversaire "+de(nom(p));
    r.push("BEGIN:VEVENT","UID:"+p.id+"@arbre-mazouz","DTSTAMP:"+t,"DTSTART;VALUE=DATE:"+d,"RRULE:FREQ=YEARLY"+(d.slice(4)==="0229"?";BYMONTH=2;BYMONTHDAY=-1":""),"SUMMARY:"+e(ti+" ("+p.b.slice(0,4)+")"),"TRANSP:TRANSPARENT","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+e(ti),"TRIGGER:PT9H","END:VALARM","END:VEVENT")}
  return r.concat("END:VCALENDAR").map(plie).join("\r\n")+"\r\n";
}

/* ---- Nouveautés ---- */
const vuJusqua=v=>{try{if(v)localStorage.setItem("arbre_neuf",v);return+localStorage.getItem("arbre_neuf")||0}catch{return 1e12}};
async function vNouveautes(){
  page('<h1>Nouveautés</h1><div id="res" class="liste"><p>Chargement…</p></div>');
  try{const l=await rpc("arbre_nouveautes",{});if(vue!=="nouveautes")return;const N={ajout:"nouvelle personne",photo:"nouvelle photo",anecdote:"nouvelle anecdote",audio:"nouveau souvenir audio",fiche:"fiche mise à jour"};
    $("#res").innerHTML=l.filter(n=>P.has(n.personne)).map(n=>carte(n.personne,`${N[n.type]}${n.n>1?" (× "+Number(n.n)+")":""} · ${n.auteur||"?"}, le ${new Date(n.quand).toLocaleDateString(LOC)}`)).join("")||"<p>Rien de nouveau pour l'instant.</p>";
    if(D.neuf){vuJusqua(D.neuf);onglets()}}
  catch(e){erreur(e)}
}
if(!LG)addEventListener("load",()=>setTimeout(demanderLangue,300));
