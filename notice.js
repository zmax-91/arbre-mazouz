// Notice d'utilisation, dans les trois langues. Les mots entre * sont les noms des boutons
const NOTICE={
fr:["Notice",[
["Ouvrir l'appli","Ouvre ton lien personnel. Il est réservé à toi, ne le transmets pas.","Pour avoir une icône sur ton téléphone : *Plus*, puis *Installer l'appli*."],
["Trouver quelqu'un","Touche *Chercher* et écris un nom.","Touche deux fois une fiche pour ouvrir l'arbre de cette personne."],
["Menu rapide","Garde le doigt appuyé sur une fiche : tu peux tout de suite modifier, ajouter ou ouvrir les photos. Sur ordinateur, fais un clic droit."],
["Modifier une fiche","1. Touche la fiche, puis *Modifier*.","2. Complète ou corrige. Pour une date, écris par exemple 20-06-77.","3. Touche *Enregistrer*, en haut.","Tu ne sais pas ? Laisse la case vide."],
["Ajouter une personne","1. Ouvre la fiche d'un proche, puis *Ajouter*.","2. Choisis : père, mère, conjoint, enfant, frère ou sœur.","3. Écris ce que tu sais, puis touche *Ajouter*."],
["Photos","Ouvre la fiche, puis *Photos* pour en ajouter une.","Touche une photo pour changer sa date ou sa légende, ou pour la *Supprimer*."],
["Souvenirs","*Écrire une anecdote* pour raconter une histoire, *Enregistrer un souvenir* pour laisser ta voix."],
["Supprimer une personne","Seuls les administrateurs peuvent le faire. Si quelqu'un est en double ou mal placé, écris à Rachid."],
["Et après ?","Tout est vérifié avant d'être publié. Dans *Corrections*, tu vois si ta modification est acceptée.","Pas de bouton *Modifier* sur une fiche ? Tu peux la voir, mais pas la corriger. Demande à Rachid.","Tu ne peux rien casser. Merci pour ton aide !"]]],
ar:["دليل الاستعمال",[
["فتح التطبيق","افتح رابطك الشخصي. هو خاص بك، فلا ترسله لأحد.","لوضع أيقونة على هاتفك: *المزيد* ثم *تثبيت التطبيق*."],
["البحث عن شخص","اضغط على *بحث* واكتب الاسم.","اضغط مرتين على بطاقة لفتح شجرة ذلك الشخص."],
["القائمة السريعة","اضغط مطولا على بطاقة: يمكنك مباشرة التعديل أو الإضافة أو فتح الصور. على الحاسوب، استعمل الزر الأيمن للفأرة."],
["تعديل بطاقة","1. اضغط على البطاقة ثم *تعديل*.","2. أكمل المعلومات أو صححها. يمكن كتابة التاريخ هكذا: 20-06-77.","3. اضغط على *حفظ* في الأعلى.","لا تعرف المعلومة؟ اترك الخانة فارغة."],
["إضافة شخص","1. افتح بطاقة أحد الأقارب ثم *إضافة*.","2. اختر: الأب، الأم، الزوج أو الزوجة، ابن أو ابنة، أخ أو أخت.","3. اكتب ما تعرفه ثم اضغط على *إضافة*."],
["الصور","افتح البطاقة ثم *الصور* لإضافة صورة.","اضغط على صورة لتغيير تاريخها أو وصفها أو من أجل *حذف* الصورة."],
["الذكريات","*كتابة ذكرى* لتحكي قصة، و*تسجيل ذكرى صوتية* لتترك صوتك."],
["حذف شخص","المشرفون فقط يمكنهم ذلك. إذا كان شخص مكررا أو في غير مكانه، فراسل رشيد."],
["وبعد ذلك؟","كل شيء يُراجع قبل نشره. في *التصحيحات* ترى هل قُبل تعديلك.","لا يوجد زر *تعديل* في بطاقة؟ يمكنك رؤيتها دون تصحيحها. اسأل رشيد.","لا يمكنك إفساد أي شيء. شكرا على مساعدتك!"]]],
nl:["Handleiding",[
["De app openen","Open je persoonlijke link. Die is alleen voor jou, stuur hem niet door.","Een icoon op je telefoon: *Meer* en dan *App installeren*."],
["Iemand vinden","Tik op *Zoeken* en typ een naam.","Tik twee keer op een kaart om de stamboom van die persoon te openen."],
["Snelmenu","Houd je vinger even op een kaart: je kunt meteen wijzigen, toevoegen of foto's openen. Op de computer klik je met de rechtermuisknop."],
["Een kaart wijzigen","1. Tik op de kaart en dan op *Wijzigen*.","2. Vul aan of verbeter. Een datum mag je typen als 20-06-77.","3. Tik bovenaan op *Opslaan*.","Weet je iets niet? Laat het vak leeg."],
["Iemand toevoegen","1. Open de kaart van een familielid en tik op *Toevoegen*.","2. Kies: vader, moeder, partner, kind, broer of zus.","3. Vul in wat je weet en tik op *Toevoegen*."],
["Foto's","Open de kaart en tik op *Foto's* om een foto toe te voegen.","Tik op een foto om de datum of het onderschrift te wijzigen, of om hem te *Verwijderen*."],
["Herinneringen","*Een anekdote schrijven* om een verhaal te vertellen, *Herinnering opnemen* om je stem achter te laten."],
["Een persoon verwijderen","Dat kunnen alleen de beheerders. Staat iemand dubbel of verkeerd? Stuur Rachid een bericht."],
["En daarna?","Alles wordt gecontroleerd voordat het verschijnt. Onder *Correcties* zie je of je wijziging is goedgekeurd.","Geen knop *Wijzigen* op een kaart? Je mag die kaart bekijken, maar niet verbeteren. Vraag het aan Rachid.","Je kunt niets kapotmaken. Bedankt voor je hulp!"]]]};
const gras=t=>esc(t).replace(/\*([^*\n]+)\*/g,"<b>$1</b>");
function vNotice(l=LG||"fr"){
  const[t,s]=NOTICE[l]||NOTICE.fr;
  page(`<div class="acts" role="group" aria-label="Langue" style="margin:0 0 10px">${["fr","nl","ar"].map(k=>`<button class="btn ${k===l?"":"g"}" data-nt="${k}" aria-pressed="${k===l}">${drap(k)} <span class="tx">${LANGUES[k]}</span></button>`).join("")}</div>
  <div class="tx" lang="${l}" dir="${l==="ar"?"rtl":"ltr"}"><h1>${esc(t)}</h1><div class="liste">${s.map(([h,...p])=>`<div class="bloc"><b>${esc(h)}</b>${p.map(q=>`<p>${gras(q)}</p>`).join("")}</div>`).join("")}</div></div>`);
  document.querySelectorAll("[data-nt]").forEach(b=>b.onclick=()=>vNotice(b.dataset.nt));
}
