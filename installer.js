// Icône sur l'écran d'accueil. iPhone : manifeste sans adresse de départ, pour que l'icône garde le lien personnel (sa mémoire est séparée de Safari)
const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;
const installee=()=>matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;
let invite=null;
{const l=document.createElement("link");l.rel="manifest";l.href=iOS?"iphone.webmanifest":"manifest.webmanifest";document.head.append(l)}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();invite=e});
addEventListener("appinstalled",()=>{invite=null;dire("Appli installée")});
async function installer(){
  if(invite){const i=invite;invite=null;await i.prompt();return}
  const tel=iOS||/Android/.test(navigator.userAgent),S='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">',
    e=iOS?[["Ouvre cette page dans Safari",'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'],["Touche Partager",'<path d="M12 15V3m-4 4 4-4 4 4M8 11H5v10h14V11h-3"/>'],["Choisis « Sur l'écran d'accueil »",'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>'],["Touche Ajouter",'<path d="m5 12 5 5 9-10"/>']]
    :tel?[["Touche le menu ⋮ du navigateur",'<path d="M12 5v.01M12 12v.01M12 19v.01"/>'],["Choisis « Ajouter à l'écran d'accueil » ou « Installer »",IC.installer],["Confirme",'<path d="m5 12 5 5 9-10"/>']]
    :[["Dans Chrome ou Edge, ouvre le menu du navigateur",'<path d="M12 5v.01M12 12v.01M12 19v.01"/>'],["Choisis « Installer » ou « Créer un raccourci »",IC.installer]];
  const d=boite();d.innerHTML=`<div class="vt"><b>Installer l'appli</b><button data-fx class="btn g" aria-label="Fermer">✕</button></div><div style="display:flex;gap:14px;align-items:center;margin-bottom:14px"><img src="icones/180.png" alt="" width="64" height="64" style="border-radius:15px"><p>Mets l'arbre sur ton écran d'accueil, avec son icône.</p></div><div class="liste">${e.map(([t,i],n)=>`<div class="bloc" style="display:flex;gap:12px;align-items:center"><b style="color:var(--vert)">${n+1}</b>${S}${i}</svg><span>${t}</span></div>`).join("")}</div>${iOS?'<p class="mute">Garde cette fenêtre ouverte pendant ces étapes : elle prépare ton accès personnel.</p>':""}`;
  if(iOS){ // le lien personnel est remis dans l'adresse le temps d'ajouter l'icône
    const base=location.pathname+location.search;history.replaceState(history.state,"",base+"#"+code);
    if(D.role==="admin")d.addEventListener("close",()=>history.replaceState(history.state,"",base),{once:true})}
}
