// Fiche en phrases courtes : naissance, décès, métier et ville sans étiquette, dans les trois langues
function phrases(p){
  const L=LG==="ar"||LG==="nl"?LG:"fr",g=p.s==="F"?1:p.s==="M"?0:2,
    M={fr:{ne:["Né","Née","Né(e)"],de:["Décédé","Décédée","Décédé(e)"],j:"le ",m:"en ",a:"en ",ou:"à ",d:"date à compléter",l:"lieu à compléter",v:"habite à ",k:"Naissance masquée (moins de 18 ans)"},
      nl:{ne:["Geboren","Geboren","Geboren"],de:["Overleden","Overleden","Overleden"],j:"op ",m:"in ",a:"in ",ou:"in ",d:"datum aan te vullen",l:"plaats aan te vullen",v:"woont in ",k:"Geboortedatum verborgen (jonger dan 18)"},
      ar:{ne:["وُلد","وُلدت","وُلد(ت)"],de:["توفي","توفيت","توفي(ت)"],j:"يوم ",m:"في ",a:"سنة ",ou:"في ",d:"التاريخ ناقص",l:"المكان ناقص",v:["يسكن في ","تسكن في ","يسكن في "][g],k:"تاريخ الميلاد مخفي (أقل من 18 سنة)"}}[L],
    V=L==="ar"?"، ":", ",vide=t=>`<span class="vide">${t}</span>`,
    // une date précise se dit « le 20 juin 1977 », sinon « en juin 1977 » ou « en 1977 »
    quand=(iso,brut)=>iso?(iso.length>7?M.j:iso.length>4?M.m:M.a)+date(iso):brut?": "+brut:"",
    phrase=(v,iso,brut,ville,lieu)=>{const q=quand(iso,brut),o=lieu?(ville?M.ou+lieu:"("+lieu+")"):"";
      return`<p class="tx">${v[g]} ${q?esc(q):o?"":": "+vide(M.d)}${o?(q?" ":"")+esc(o):""}${!q&&o?V+vide(M.d):""}${o?"":V+vide(M.l)}</p>`},
    vie2=[p.mt?`<span class="tx">${esc(p.mt)}</span>`:"",p.si?`<span>${situation(p)}</span>`:"",p.vi?`<span class="tx">${M.v+esc(p.vi)}</span>`:""].filter(Boolean);
  if(vie2[0]&&!p.mt&&!p.si)vie2[0]=vie2[0].replace(/>(.)/,(_,c)=>">"+c.toUpperCase());
  return`<div class="phr">${p.k?`<p class="tx mute">${M.k}</p>`:phrase(M.ne,p.b,p.bb,p.bl,lieuN(p))}${p.m?phrase(M.de,p.d,p.db,p.dl,p.dl):""}${vie2.length?`<p>${vie2.join(" · ")}</p>`:""}</div>`;
}
// Femme mariée : nom d'épouse en grand, puis « née … ». Dans l'arbre, la carte garde le nom de jeune fille
const nomFiche=p=>mariee(p)&&p.ne?esc(nom({...p,n:p.ne}))+` <span class="age tx">${{ar:"قبل الزواج:",nl:"geboren"}[LG]||"née"} ${p.n?esc(p.n):`<span class="vide">${{ar:"الاسم ناقص",nl:"naam aan te vullen"}[LG]||"nom à compléter"}</span>`}</span>`:esc(nom(p));
