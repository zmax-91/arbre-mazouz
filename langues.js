// Français par défaut. L'arabe et le néerlandais remplacent les textes de l'interface à l'affichage.
const LANGUES={fr:"Français",ar:"العربية",nl:"Nederlands"};
const LG=(()=>{let l=new URLSearchParams(location.search).get("l");if(!LANGUES[l])try{l=localStorage.getItem("arbre_langue")}catch{}return LANGUES[l]?l:""})();
const LOC={ar:"ar-MA-u-nu-latn",nl:"nl-NL"}[LG]||"fr-FR";
const MOIS={ar:["يناير","فبراير","مارس","أبريل","ماي","يونيو","يوليوز","غشت","شتنبر","أكتوبر","نونبر","دجنبر"],nl:["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"]}[LG]||["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
document.documentElement.lang=LG||"fr";if(LG==="ar")document.documentElement.dir="rtl";
function choisirLangue(l){try{localStorage.setItem("arbre_langue",l)}catch{}const u=new URL(location.href);u.searchParams.set("l",l);if(u.href===location.href)location.reload();else{history.replaceState(null,"",u);location.reload()}}
// français | arabe | néerlandais
const TEXTES=`Arbre Mazouz|شجرة مزوز|Stamboom Mazouz
Arbre|الشجرة|Stamboom
Chercher|بحث|Zoeken
À compléter|للإكمال|Aan te vullen
À valider|للمصادقة|Goed te keuren
Corrections|التصحيحات|Correcties
Mes corrections|تصحيحاتي|Mijn correcties
Anniversaires|أعياد الميلاد|Verjaardagen
Anecdotes|ذكريات|Anekdotes
Dernières anecdotes|آخر الذكريات|Laatste anekdotes
Imprimer|طباعة|Afdrukken
Invitations|الدعوات|Uitnodigingen
Nouveautés|الجديد|Nieuws
Parenté|القرابة|Verwantschap
Plus|المزيد|Meer
Plus…|المزيد…|Meer…
Afficher|عرض|Tonen
Revenir à moi|العودة إليّ|Terug naar mij
Chercher une personne|ابحث عن شخص|Zoek een persoon
Qui afficher dans l'arbre|من يظهر في الشجرة|Wie tonen in de stamboom
Tout le monde|الجميع|Iedereen
Sans les maris|بدون الأزواج|Zonder echtgenoten
Sans les épouses|بدون الزوجات|Zonder echtgenotes
Famille seule, sans conjoints|العائلة فقط، بدون الأزواج والزوجات|Alleen familie, zonder partners
Frères et sœurs seulement|الإخوة والأخوات فقط|Alleen broers en zussen
Personne à ce nom|لا أحد بهذا الاسم|Niemand met deze naam
Langue|اللغة|Taal
Chargement…|جارٍ التحميل…|Laden…
Prénom, nom ou les deux|الاسم الشخصي أو العائلي أو كلاهما|Voornaam, achternaam of beide
Quelle branche ?|أي فرع؟|Welke tak?
Ma famille proche|عائلتي القريبة|Mijn naaste familie
Tout l'arbre|كل الشجرة|Hele stamboom
Personnes non reliées|أشخاص غير مرتبطين|Niet-gekoppelde personen
À vérifier (doublons, dates)|للتحقق (تكرار، تواريخ)|Te controleren (dubbels, datums)
Fiche complète, mais non reliée|بطاقة كاملة لكنها غير مرتبطة|Volledig, maar niet gekoppeld
prénom|الاسم الشخصي|voornaam
nom|الاسم العائلي|achternaam
date de naissance|تاريخ الميلاد|geboortedatum
lieu de naissance|مكان الميلاد|geboorteplaats
prénom ?|الاسم؟|voornaam?
nom ?|اللقب؟|naam?
Sans nom|بدون اسم|Zonder naam
C'est toi|هذا أنت|Dit ben jij
Pas de lien direct trouvé avec toi|لم يُعثر على صلة مباشرة بك|Geen directe verwantschap met jou gevonden
Naissance|الميلاد|Geboorte
Lieu|المكان|Plaats
Ce qu'il ou elle voit :|ما يراه أو تراه:|Wat hij of zij ziet:
tout l'arbre, avec les noms, dates et photos. Seules les dates et photos des moins de 18 ans sont cachées, sauf dans sa famille proche.|الشجرة كلها بالأسماء والتواريخ والصور. تُخفى فقط تواريخ وصور من هم دون 18 سنة، إلا في عائلته القريبة.|de hele stamboom, met namen, data en foto's. Alleen data en foto's van minderjarigen zijn verborgen, behalve in de naaste familie.
Voir l'aperçu et choisir des branches|عرض المعاينة واختيار الفروع|Voorbeeld bekijken en takken kiezen
Son arbre|شجرته|Zijn/haar stamboom
Cet invité peut corriger cette fiche.|يمكن لهذا المدعو تصحيح هذه البطاقة.|Deze gast kan deze kaart verbeteren.
Cet invité voit cette fiche, sans pouvoir la corriger.|يرى هذا المدعو هذه البطاقة دون إمكانية تصحيحها.|Deze gast ziet deze kaart, maar kan ze niet verbeteren.
Retirer cette branche|إزالة هذا الفرع|Deze tak verwijderen
Ajouter cette branche|إضافة هذا الفرع|Deze tak toevoegen
Une branche : la personne, ses descendants et leurs conjoints.|الفرع: الشخص وذريته وأزواجهم.|Een tak: de persoon, de nakomelingen en hun partners.
Grands-oncles et grands-tantes|أعمام وأخوال الوالدين|Oudooms en oudtantes
Belle-famille|عائلة الزوج أو الزوجة|Schoonfamilie
Autres branches|فروع أخرى|Andere takken
Une autre personne|شخص آخر|Een andere persoon
Ajouter des branches|إضافة فروع|Takken toevoegen
Branches en plus|فروع إضافية|Extra takken
Coche les branches que|حدد الفروع التي يمكن أن يصححها أيضا|Vink de takken aan die
pourra aussi corriger. Une branche : la personne, ses descendants et leurs conjoints.|. الفرع: الشخص وذريته وأزواجهم.|ook mag verbeteren. Een tak: de persoon, de nakomelingen en hun partners.
Aperçu pour|معاينة لـ|Voorbeeld voor
Quitter|خروج|Sluiten
Famille proche|العائلة القريبة|Naaste familie
Sa branche|فرعه|Zijn/haar tak
Enregistrer ces droits|حفظ هذه الصلاحيات|Deze rechten opslaan
Inviter avec ces droits|الدعوة بهذه الصلاحيات|Uitnodigen met deze rechten
Fiches pâles : il ou elle les voit, sans pouvoir les corriger. Appui long sur une fiche pour ajouter sa branche.|البطاقات الباهتة: يراها دون إمكانية تصحيحها. اضغط مطولا على بطاقة لإضافة فرعها.|Bleke kaarten: zichtbaar, maar niet te verbeteren. Druk lang op een kaart om die tak toe te voegen.
Aperçu : rien n'est enregistré|معاينة: لا يُحفظ أي شيء|Voorbeeld: er wordt niets opgeslagen
Pas disponible dans l'aperçu|غير متاح في المعاينة|Niet beschikbaar in het voorbeeld
Voir son aperçu|عرض معاينته|Voorbeeld bekijken
Notice|دليل الاستعمال|Handleiding
Sa famille|عائلته|Zijn/haar familie
Parents, grands-parents, frères et sœurs, oncles et tantes, leurs enfants, conjoint et enfants|الوالدان والأجداد والإخوة والأعمام والأخوال وأبناؤهم والزوج والأبناء|Ouders, grootouders, broers en zussen, ooms en tantes, hun kinderen, partner en kinderen
Tous ses ancêtres, leurs descendants et les conjoints|جميع أجداده وذريتهم والأزواج|Alle voorouders, hun nakomelingen en de partners
Tout ce qu'il ou elle voit|كل ما يراه|Alles wat hij of zij ziet
Tout ce qu'il voit|كل ما يراه|Alles wat hij ziet
Que peut-il ou elle voir ?|ماذا يمكنه أن يرى؟|Wat mag hij of zij zien?
Les dates et photos des moins de 18 ans restent cachées, sauf dans sa famille proche. Rien n'est publié sans ta validation.|تبقى تواريخ وصور من هم دون 18 سنة مخفية، إلا في عائلته القريبة. لا يُنشر شيء دون موافقتك.|Data en foto's van minderjarigen blijven verborgen, behalve in de naaste familie. Niets verschijnt zonder jouw goedkeuring.
Voit :|يرى:|Ziet:
Corrige :|يصحح:|Verbetert:
Changer|تغيير|Wijzigen
Coche les branches à montrer aussi à|حدد الفروع التي ستظهر أيضا لـ|Vink de takken aan die ook zichtbaar worden voor
. Une branche : la personne, ses descendants et leurs conjoints. Il ou elle pourra aussi les corriger.|. الفرع: الشخص وذريته وأزواجهم. ويمكنه أيضا تصحيحها.|. Een tak: de persoon, de nakomelingen en hun partners. Hij of zij mag ze ook verbeteren.
Belles-familles des frères et sœurs|أصهار الإخوة والأخوات|Schoonfamilies van broers en zussen
Fiches pâles : il ou elle les voit, sans pouvoir les corriger.|البطاقات الباهتة: يراها دون إمكانية تصحيحها.|Bleke kaarten: zichtbaar, maar niet te verbeteren.
Dernière mise à jour :|آخر تحديث:|Laatst bijgewerkt:
Aucun changement depuis l'import d'Ancestry|لا تغيير منذ الاستيراد من Ancestry|Geen wijzigingen sinds de import uit Ancestry
· validé par|· صادق عليه|· goedgekeurd door
Fiche créée|أُنشئت البطاقة|Kaart aangemaakt
Photo modifiée|عُدلت صورة|Foto gewijzigd
Personnes identifiées sur une photo|تم تحديد أشخاص في صورة|Personen op een foto aangeduid
Anecdote ajoutée|أضيفت ذكرى|Anekdote toegevoegd
Anecdote modifiée|عُدلت ذكرى|Anekdote gewijzigd
Souvenir audio ajouté|أضيفت ذكرى صوتية|Geluidsherinnering toegevoegd
Recette ou tradition ajoutée|أضيفت وصفة أو تقليد|Recept of traditie toegevoegd
Recette ou tradition supprimée|حُذفت وصفة أو تقليد|Recept of traditie verwijderd
Modification|تعديل|Wijziging
Union :|الارتباط:|Relatie:
Anecdote|ذكرى|Anekdote
Audio|تسجيل صوتي|Audio
Pas de lien direct avec toi|لا توجد صلة مباشرة بك|Geen directe band met jou
Lien :|الصلة:|Band:
enfants|أبناء|kinderen
Ajouter Ben / Bent (fils de, fille de)|إضافة بن / بنت|Ben / Bent toevoegen (zoon van, dochter van)
Fille de (Bent)|بنت|Dochter van (Bent)
Fils de (Ben)|ابن|Zoon van (Ben)
Fils de, fille de (Ben / Bent)|ابن أو بنت|Zoon van, dochter van (Ben / Bent)
Ben / Bent|بن / بنت|Ben / Bent
Tu ajoutes une nouvelle personne dans l'arbre.|أنت تضيف شخصا جديدا إلى الشجرة.|Je voegt een nieuwe persoon toe aan de stamboom.
Vérifie d'abord qu'elle n'y est pas déjà.|تأكد أولا أنه غير موجود فيها.|Kijk eerst of die er niet al in staat.
Déjà enregistrés :|مسجلون من قبل:|Staan er al in:
C'est l'une de ces personnes ? Touche son nom pour ouvrir sa fiche, sans rien ajouter.|هل هو أحد هؤلاء؟ اضغط على اسمه لفتح بطاقته دون إضافة أي شيء.|Is het een van deze personen? Tik op de naam om de kaart te openen, zonder iets toe te voegen.
Tu modifies la fiche de|أنت تعدل بطاقة|Je wijzigt de kaart van
Pour une autre personne, annule et choisis Ajouter.|لشخص آخر، ألغِ واختر «إضافة».|Gaat het om iemand anders? Annuleer en kies Toevoegen.
Revenir|رجوع|Terug
Tu ajoutes une nouvelle personne|أنت تضيف شخصا جديدا|Je voegt een nieuwe persoon toe
Elle n'existe pas encore dans l'arbre ?|هل هو غير موجود بعد في الشجرة؟|Staat die nog niet in de stamboom?
Oui, ajouter|نعم، أضف|Ja, toevoegen
Cette personne existe peut-être déjà|ربما يوجد هذا الشخص من قبل|Deze persoon bestaat misschien al
Tu veux ajouter :|تريد إضافة:|Je wilt toevoegen:
Fiches qui lui ressemblent :|بطاقات مشابهة:|Kaarten die erop lijken:
C'est elle, ouvrir sa fiche|هو نفسه، افتح بطاقته|Dat is dezelfde, kaart openen
C'est elle, la relier|هو نفسه، اربطه|Dat is dezelfde, verbinden
Non, c'est une autre personne : ajouter|لا، شخص آخر: أضف|Nee, iemand anders: toevoegen
Attention, tu changes le prénom|انتبه، أنت تغير الاسم|Let op, je verandert de voornaam
Tu modifies une fiche|أنت تعدل بطاقة|Je wijzigt een kaart
Fiche de|بطاقة|Kaart van
C'est bien la même personne ?|هل هو الشخص نفسه؟|Is het echt dezelfde persoon?
Si tu veux ajouter quelqu'un d'autre, reviens et choisis Ajouter. Sinon cette fiche serait remplacée.|إذا أردت إضافة شخص آخر، فارجع واختر «إضافة». وإلا فستُستبدل هذه البطاقة.|Wil je iemand anders toevoegen? Ga terug en kies Toevoegen. Anders wordt deze kaart vervangen.
Oui, c'est la même personne|نعم، هو الشخص نفسه|Ja, dezelfde persoon
Envoyer|إرسال|Versturen
Père de|أب|Vader van
Mère de|أم|Moeder van
Conjoint(e) de|زوج(ة)|Partner van
Frère ou sœur de|أخ أو أخت|Broer of zus van
« Tout accepter » laisse de côté les doublons possibles.|«قبول الكل» يترك التكرارات المحتملة جانبا.|"Alles goedkeuren" slaat mogelijke dubbels over.
Note|ملاحظة|Notitie
Note personnelle|ملاحظة شخصية|Persoonlijke notitie
Note partagée avec toi par|ملاحظة شاركها معك|Notitie met jou gedeeld door
Visible par toi et|تراها أنت و|Zichtbaar voor jou en
Toi seul peux lire cette note|أنت وحدك من يقرأ هذه الملاحظة|Alleen jij kunt deze notitie lezen
Toi seul pourras lire cette note|أنت وحدك من سيقرأ هذه الملاحظة|Alleen jij kunt deze notitie straks lezen
Donner accès|منح الوصول|Toegang geven
Donner accès à cette note|منح الوصول إلى هذه الملاحظة|Toegang geven tot deze notitie
Personne n'est coché : toi seul peux la lire. Ceux que tu coches pourront la lire, sans la modifier.|إن لم تحدد أحدا فأنت وحدك من يقرؤها. من تحددهم يمكنهم قراءتها دون تعديلها.|Niemand aangevinkt: alleen jij kunt ze lezen. Wie je aanvinkt, kan ze lezen maar niet wijzigen.
ne voit pas cette fiche|لا يرى هذه البطاقة|ziet deze kaart niet
administrateur|مشرف|beheerder
Aucun invité pour l'instant.|لا يوجد مدعوون حاليا.|Nog geen gasten.
Note enregistrée|حُفظت الملاحظة|Notitie opgeslagen
Note supprimée|حُذفت الملاحظة|Notitie verwijderd
Accès enregistré|حُفظ الوصول|Toegang opgeslagen
Mes notes personnelles|ملاحظاتي الشخصية|Mijn persoonlijke notities
Toutes tes notes privées dans un fichier texte. Toi seul as ce bouton.|كل ملاحظاتك الخاصة في ملف نصي. أنت وحدك لديك هذا الزر.|Al je privénotities in een tekstbestand. Alleen jij hebt deze knop.
Exporter mes notes|تصدير ملاحظاتي|Mijn notities exporteren
Aucune note pour l'instant|لا توجد ملاحظات حاليا|Nog geen notities
Notes exportées|صُدّرت الملاحظات|Notities geëxporteerd
Autre photo|صورة أخرى|Andere foto
Ville de naissance|مدينة الميلاد|Geboorteplaats
Pays (facultatif)|البلد (اختياري)|Land (optioneel)
Pays de naissance|بلد الميلاد|Geboorteland
Ville|المدينة|Stad
Situation|الوضعية|Situatie
Retraité|متقاعد|Gepensioneerd
Retraitée|متقاعدة|Gepensioneerd
Étudiant|طالب|Student
Étudiante|طالبة|Studente
Ouvrir le calendrier|فتح التقويم|Kalender openen
Effacer|مسح|Wissen
20-06-77 ou 1977|20-06-77 أو 1977|20-06-77 of 1977
Date non reconnue : écris 20-06-77, 20/06/1977 ou 1977|تاريخ غير مفهوم: اكتب 20-06-77 أو 20/06/1977 أو 1977|Datum niet herkend: schrijf 20-06-77, 20/06/1977 of 1977
Cette date est dans le futur|هذا التاريخ في المستقبل|Deze datum ligt in de toekomst
moins d'un an|أقل من سنة|jonger dan 1 jaar
1 an|سنة واحدة|1 jaar
Décès|الوفاة|Overlijden
Lieu décès|مكان الوفاة|Plaats overlijden
à compléter|يُرجى الإكمال|aan te vullen
masquée (moins de 18 ans)|مخفي (أقل من 18 سنة)|verborgen (jonger dan 18)
masqué|مخفي|verborgen
date masquée|التاريخ مخفي|datum verborgen
décès, date inconnue|توفي، التاريخ غير معروف|overleden, datum onbekend
↗ déjà affiché|↗ معروض من قبل|↗ al getoond
Modifier|تعديل|Wijzigen
Ajouter|إضافة|Toevoegen
Photos|الصور|Foto's
Voir sa famille en couleur|عرض عائلته بالألوان|Toon deze familie in kleur
Son arbre seul|شجرته فقط|Alleen zijn/haar stamboom
Corriger les liens|تصحيح الروابط|Verbanden corrigeren
Comment on est liés ?|ما صلة القرابة بيننا؟|Hoe zijn wij familie?
Inviter|دعوة|Uitnodigen
Écrire une anecdote|كتابة ذكرى|Een anekdote schrijven
Aucune pour l'instant. Un souvenir à raconter ?|لا شيء بعد. هل لديك ذكرى ترويها؟|Nog geen. Heb je een herinnering te vertellen?
Anecdotes indisponibles pour l'instant.|الذكريات غير متاحة حاليا.|Anekdotes nu niet beschikbaar.
Parents|الوالدان|Ouders
Unions|الزيجات|Relaties
Enfants|الأبناء|Kinderen
Frères et sœurs|الإخوة والأخوات|Broers en zussen
frères et sœurs|الإخوة والأخوات|broers en zussen
Prénom|الاسم الشخصي|Voornaam
Prénom en arabe|الاسم الشخصي بالعربية|Voornaam in het Arabisch
Nom|الاسم العائلي|Achternaam
Sexe|الجنس|Geslacht
Non précisé|غير محدد|Niet opgegeven
non précisé|غير محدد|niet opgegeven
Homme|ذكر|Man
Femme|أنثى|Vrouw
homme|ذكر|man
femme|أنثى|vrouw
Jour|اليوم|Dag
Mois|الشهر|Maand
Année|السنة|Jaar
Lieu de naissance|مكان الميلاد|Geboorteplaats
Personne décédée|شخص متوفى|Overleden persoon
Décédé(e)|متوفى|Overleden
Lieu du décès|مكان الوفاة|Plaats van overlijden
Mariés|متزوجان|Getrouwd
En couple|مرتبطان|Samenwonend
Séparés|منفصلان|Uit elkaar
Divorcés|مطلقان|Gescheiden
div.|طلاق|gesch.
sép.|انفصال|uit elk.
Enregistrer|حفظ|Opslaan
Annuler|إلغاء|Annuleren
Retour|رجوع|Terug
Suivant|التالي|Volgende
Terminé|تم|Klaar
Supprimer|حذف|Verwijderen
Fermer|إغلاق|Sluiten
Fermer la fiche|إغلاق البطاقة|Kaart sluiten
Copier|نسخ|Kopiëren
Partager|مشاركة|Delen
Confirmer ?|تأكيد؟|Bevestigen?
oui|نعم|ja
non|لا|nee
vide|فارغ|leeg
vides|فارغة|leeg
Ta correction sera visible après validation.|سيظهر تصحيحك بعد المصادقة عليه.|Je correctie wordt zichtbaar na goedkeuring.
Qui veux-tu ajouter ?|من تريد أن تضيف؟|Wie wil je toevoegen?
Père|الأب|Vader
Mère|الأم|Moeder
Conjoint(e)|الزوج(ة)|Partner
Enfant|ابن أو ابنة|Kind
Frère ou sœur|أخ أو أخت|Broer of zus
Pour ajouter un frère ou une sœur, ajoute d'abord un parent.|لإضافة أخ أو أخت، أضف أولا أحد الوالدين.|Voeg eerst een ouder toe om een broer of zus toe te voegen.
Avec qui ?|مع من؟|Met wie?
Autre parent inconnu|الوالد الآخر غير معروف|Andere ouder onbekend
Est aussi le parent de…|هو أيضا والد…|Is ook ouder van…
Aucun enfant déjà affiché|لا أحد من الأبناء المعروضين|Geen van de getoonde kinderen
Déjà dans l'arbre ? Si oui, touche son nom pour la relier :|موجود في الشجرة؟ إن كان كذلك، المس الاسم لربطه:|Al in de stamboom? Tik dan op de naam om te koppelen:
Touche encore pour confirmer le lien|المس مرة أخرى لتأكيد الرابط|Tik nog eens om te bevestigen
Ajouter une photo|إضافة صورة|Foto toevoegen
Avant / après|قبل / بعد|Voor / na
Aucune photo pour l'instant.|لا توجد صور بعد.|Nog geen foto's.
La plus récente s'affiche dans l'arbre, sauf si une photo est épinglée 📌.|تظهر أحدث صورة في الشجرة، إلا إذا ثُبّتت صورة 📌.|De nieuwste foto staat in de stamboom, tenzij een foto is vastgezet 📌.
sans date|بدون تاريخ|zonder datum
Sans date|بدون تاريخ|Zonder datum
Toujours afficher celle-ci|تثبيت هذه الصورة|Altijd deze tonen
Ne plus épingler|إلغاء التثبيت|Niet meer vastzetten
Date et légende|التاريخ والتعليق|Datum en bijschrift
Date de la photo (l'année suffit)|تاريخ الصورة (السنة تكفي)|Datum van de foto (jaar is genoeg)
Légende|التعليق|Bijschrift
Légende (facultatif)|التعليق (اختياري)|Bijschrift (optioneel)
Prends une photo ou choisis-en une|التقط صورة أو اختر واحدة|Maak een foto of kies er een
Tire les coins pour rogner, glisse pour déplacer.|اسحب الزوايا للقص، واسحب للتحريك.|Sleep de hoeken om bij te snijden, sleep om te verplaatsen.
Tout garder|الصورة كاملة|Alles houden
Carré|مربع|Vierkant
Carré ✓|مربع ✓|Vierkant ✓
↻ Tourner|↻ تدوير|↻ Draaien
La taille et la qualité sont réglées automatiquement.|يُضبط الحجم والجودة تلقائيا.|Grootte en kwaliteit worden automatisch ingesteld.
Vignette de l'arbre|صورة الشجرة المصغرة|Miniatuur voor de stamboom
Cadre le visage : c'est ce qu'on verra dans l'arbre. La photo entière reste dans l'album.|ضع الوجه داخل الإطار: هذا ما سيظهر في الشجرة. وتبقى الصورة الكاملة في الألبوم.|Kader het gezicht: dit zie je in de stamboom. De hele foto blijft in het album.
Zoom|تكبير|Zoom
Moins de 18 ans, ou date de naissance inconnue : photos visibles seulement par les administrateurs et la famille proche.|أقل من 18 سنة أو تاريخ ميلاد غير معروف: الصور يراها المشرفون والعائلة القريبة فقط.|Jonger dan 18 of geboortedatum onbekend: foto's alleen zichtbaar voor beheerders en naaste familie.
Ton texte|النص|Je tekst
Visible par moi seul|مرئي لي وحدي|Alleen zichtbaar voor mij
Modifier l'anecdote|تعديل الذكرى|Anekdote wijzigen
Pour en écrire une : ouvre une fiche, puis « Écrire une anecdote ».|لكتابة ذكرى: افتح بطاقة ثم اختر «كتابة ذكرى».|Zelf schrijven: open een kaart en kies ‘Een anekdote schrijven’.
Aucune anecdote pour l'instant.|لا توجد ذكريات بعد.|Nog geen anekdotes.
Voir la fiche|عرض البطاقة|Kaart bekijken
🔒 visible par toi seul|🔒 مرئي لك وحدك|🔒 alleen zichtbaar voor jou
en attente de validation|في انتظار المصادقة|wacht op goedkeuring
Tout l'arbre, pas seulement ma famille proche|كل الشجرة، وليس عائلتي القريبة فقط|Hele stamboom, niet alleen mijn naaste familie
Seulement les personnes vivantes dont le jour de naissance est connu.|فقط الأحياء الذين يُعرف يوم ميلادهم.|Alleen levende personen van wie de geboortedag bekend is.
Aucune date complète pour l'instant.|لا يوجد تاريخ كامل بعد.|Nog geen volledige datums.
Aujourd'hui !|اليوم!|Vandaag!
Demain|غدا|Morgen
Ajouter à mon calendrier|إضافة إلى تقويمي|Aan mijn agenda toevoegen
Le fichier contient les anniversaires de cette liste, chaque année, avec un rappel le matin.|يحتوي الملف على أعياد ميلاد هذه القائمة، كل سنة، مع تذكير في الصباح.|Het bestand bevat de verjaardagen van deze lijst, elk jaar, met een herinnering 's ochtends.
Coordonnées|معلومات الاتصال|Contactgegevens
Mes coordonnées|معلومات الاتصال الخاصة بي|Mijn contactgegevens
Remplir mes coordonnées|ملء معلومات الاتصال|Mijn gegevens invullen
Appeler|اتصال|Bellen
WhatsApp|واتساب|WhatsApp
E-mail|البريد الإلكتروني|E-mail
Téléphone|الهاتف|Telefoon
Pays|البلد|Land
France|فرنسا|Frankrijk
Maroc|المغرب|Marokko
Pays-Bas|هولندا|Nederland
Belgique|بلجيكا|België
Allemagne|ألمانيا|Duitsland
Espagne|إسبانيا|Spanje
Autre (tape + et l'indicatif)|آخر (اكتب + ثم رمز البلد)|Anders (typ + en landnummer)
Qui peut les voir ?|من يمكنه رؤيتها؟|Wie mag ze zien?
Ma famille proche seulement|عائلتي القريبة فقط|Alleen mijn naaste familie
Toute la famille invitée|كل أفراد العائلة المدعوين|Alle uitgenodigde familie
Personne d'autre que moi|لا أحد غيري|Niemand behalve ik
J'ai 18 ans ou plus|عمري 18 سنة أو أكثر|Ik ben 18 jaar of ouder
Vide les deux cases pour tout effacer.|أفرغ الخانتين لحذف كل شيء.|Maak beide velden leeg om alles te wissen.
Choisis deux personnes : l'appli montre le chemin entre elles.|اختر شخصين: يعرض التطبيق الصلة بينهما.|Kies twee personen: de app toont de weg tussen hen.
Première personne|الشخص الأول|Eerste persoon
Deuxième personne|الشخص الثاني|Tweede persoon
Aucun chemin trouvé entre ces deux personnes.|لم يُعثر على صلة بين هذين الشخصين.|Geen verband gevonden tussen deze twee personen.
Voir ce chemin dans l'arbre|عرض هذه الصلة في الشجرة|Toon deze weg in de stamboom
C'est la même personne.|إنه الشخص نفسه.|Dit is dezelfde persoon.
Rien de nouveau pour l'instant.|لا جديد الآن.|Nog niets nieuws.
nouvelle personne|شخص جديد|nieuwe persoon
nouvelle photo|صورة جديدة|nieuwe foto
nouvelle anecdote|ذكرى جديدة|nieuwe anekdote
fiche mise à jour|تحديث البطاقة|kaart bijgewerkt
Aucune correction à valider.|لا توجد تصحيحات للمصادقة.|Geen correcties om goed te keuren.
Aucune correction en attente.|لا توجد تصحيحات في الانتظار.|Geen correcties in afwachting.
Historique|السجل|Geschiedenis
Accepter|قبول|Accepteren
Refuser|رفض|Weigeren
Revenir en arrière|تراجع|Ongedaan maken
publiée|منشور|gepubliceerd
refusée|مرفوض|geweigerd
annulée|ملغى|geannuleerd
Nouvelle photo|صورة جديدة|Nieuwe foto
Nouvelle anecdote :|ذكرى جديدة:|Nieuwe anekdote:
Photo supprimée|حُذفت الصورة|Foto verwijderd
Anecdote supprimée|حُذفت الذكرى|Anekdote verwijderd
Anecdote enregistrée|حُفظت الذكرى|Anekdote opgeslagen
Fiche enregistrée|حُفظت البطاقة|Kaart opgeslagen
Photo ajoutée|أُضيفت الصورة|Foto toegevoegd
Photo mise à jour|حُدّثت الصورة|Foto bijgewerkt
Photo épinglée|ثُبّتت الصورة|Foto vastgezet
Personne ajoutée|أُضيف الشخص|Persoon toegevoegd
Lien ajouté|أُضيف الرابط|Verband toegevoegd
Coordonnées enregistrées|حُفظت معلومات الاتصال|Contactgegevens opgeslagen
Coordonnées effacées|حُذفت معلومات الاتصال|Contactgegevens gewist
Envoyé pour validation|أُرسل للمصادقة|Verzonden ter goedkeuring
Rien n'a changé|لم يتغير شيء|Niets gewijzigd
Lien copié|نُسخ الرابط|Link gekopieerd
Copie le lien affiché|انسخ الرابط المعروض|Kopieer de getoonde link
Indique au moins le prénom|اكتب الاسم الشخصي على الأقل|Vul minstens de voornaam in
Écris d'abord ton texte|اكتب النص أولا|Schrijf eerst je tekst
Année à 4 chiffres, par exemple 1977|السنة بأربعة أرقام، مثلا 1977|Jaar met 4 cijfers, bijvoorbeeld 1977
Choisis aussi le mois|اختر الشهر أيضا|Kies ook de maand
Ce jour n'existe pas dans ce mois|هذا اليوم غير موجود في هذا الشهر|Deze dag bestaat niet in die maand
Image illisible : essaie en JPG ou PNG|تعذرت قراءة الصورة: جرّب JPG أو PNG|Afbeelding onleesbaar: probeer JPG of PNG
Connexion impossible. Vérifie internet puis réessaie.|تعذر الاتصال. تحقق من الإنترنت ثم أعد المحاولة.|Geen verbinding. Controleer internet en probeer opnieuw.
Connexion impossible. Vérifie internet.|تعذر الاتصال. تحقق من الإنترنت.|Geen verbinding. Controleer internet.
Réessayer|إعادة المحاولة|Opnieuw proberen
Une valeur n'est pas valable, vérifie la fiche|قيمة غير صالحة، تحقق من البيانات|Een waarde is ongeldig, controleer de gegevens
Tu peux corriger seulement ta famille proche|يمكنك تصحيح عائلتك القريبة فقط|Je kunt alleen je naaste familie corrigeren
Impossible : la fiche ou la demande a changé entre-temps|غير ممكن: تغيرت البطاقة أو الطلب في هذه الأثناء|Niet mogelijk: de kaart of aanvraag is intussen gewijzigd
Cette personne a déjà des parents|لهذا الشخص والدان من قبل|Deze persoon heeft al ouders
Ces deux personnes sont déjà reliées|هذان الشخصان مرتبطان من قبل|Deze twee personen zijn al gekoppeld
Ce lien n'est pas possible entre ces deux personnes|هذا الرابط غير ممكن بين هذين الشخصين|Dit verband is niet mogelijk tussen deze twee personen
Ajoute d'abord un parent|أضف أولا أحد الوالدين|Voeg eerst een ouder toe
Cette photo est déjà dans l'album|هذه الصورة موجودة في الألبوم|Deze foto staat al in het album
Trop de demandes en attente : Rachid doit d'abord les valider|طلبات كثيرة في الانتظار: يجب أن يصادق عليها رشيد أولا|Te veel aanvragen in afwachting: Rachid moet ze eerst goedkeuren
Les coordonnées sont réservées aux personnes de 18 ans et plus|معلومات الاتصال مخصصة لمن عمره 18 سنة أو أكثر|Contactgegevens zijn alleen voor personen vanaf 18 jaar
Indique ton e-mail ou ton numéro complet|اكتب بريدك الإلكتروني أو رقمك كاملا|Vul je e-mail of volledige nummer in
Tu n'as pas ce droit|ليس لديك هذه الصلاحية|Je hebt dit recht niet
Arbre privé, réservé à la famille.|شجرة خاصة بالعائلة.|Privéstamboom, alleen voor familie.
Colle ton lien ou ton code d'invitation|ألصق رابط أو رمز الدعوة|Plak je uitnodigingslink of -code
Colle le lien ou le code à utiliser sur cet appareil.|ألصق الرابط أو الرمز لاستعماله على هذا الجهاز.|Plak de link of code voor dit apparaat.
Entrer|دخول|Openen
Code non reconnu|رمز غير معروف|Code niet herkend
Ce lien n'est plus valable. Demande un nouveau lien à Rachid.|لم يعد هذا الرابط صالحا. اطلب رابطا جديدا من رشيد.|Deze link is niet meer geldig. Vraag Rachid om een nieuwe.
Ce lien n'est plus valable : ton accès habituel est conservé|لم يعد هذا الرابط صالحا: بقي دخولك المعتاد محفوظا|Deze link is niet meer geldig: je gewone toegang blijft behouden
Pour inviter : ouvre la fiche de la personne, puis « Inviter ». Le lien est personnel.|للدعوة: افتح بطاقة الشخص ثم «المزيد» و«دعوة». الرابط شخصي.|Uitnodigen: open de kaart, kies ‘Meer’ en ‘Uitnodigen’. De link is persoonlijk.
Aucune invitation pour l'instant.|لا توجد دعوات بعد.|Nog geen uitnodigingen.
Retirer l'accès|سحب الدخول|Toegang intrekken
Pas encore ouvert|لم يُفتح بعد|Nog niet geopend
Droits complets|صلاحيات كاملة|Volledige rechten
Donner les droits complets|منح صلاحيات كاملة|Volledige rechten geven
Retirer les droits complets|سحب الصلاحيات الكاملة|Volledige rechten intrekken
Mon accès|دخولي|Mijn toegang
Changer mon code|تغيير رمزي|Mijn code wijzigen
Confirmer le changement ?|تأكيد التغيير؟|Wijziging bevestigen?
Entrer un autre code|إدخال رمز آخر|Andere code invoeren
Lien personnel, affiché une seule fois|رابط شخصي يظهر مرة واحدة|Persoonlijke link, eenmalig getoond
mari|زوج|man
épouse|زوجة|vrouw
compagnon|رفيق|partner
compagne|رفيقة|partner
père|أب|vader
mère|أم|moeder
fils|ابن|zoon
fille|ابنة|dochter
frère|أخ|broer
sœur|أخت|zus
grand-père|جد|grootvader
grand-mère|جدة|grootmoeder
petit-fils|حفيد|kleinzoon
petite-fille|حفيدة|kleindochter
oncle|عم أو خال|oom
tante|عمة أو خالة|tante
grand-oncle|عم أو خال الوالد|oudoom
grand-tante|عمة أو خالة الوالد|oudtante
neveu|ابن الأخ أو الأخت|neef (oomzegger)
nièce|ابنة الأخ أو الأخت|nicht (oomzegger)
petit-neveu|حفيد الأخ أو الأخت|achterneef
petite-nièce|حفيدة الأخ أو الأخت|achternicht
cousin germain|ابن العم أو الخال|neef
cousine germaine|ابنة العم أو الخال|nicht
cousin|قريب|neef
cousine|قريبة|nicht
beau-père|حمو أو زوج الأم|schoonvader of stiefvader
belle-mère|حماة أو زوجة الأب|schoonmoeder of stiefmoeder
gendre|صهر|schoonzoon
belle-fille|كنة أو ربيبة|schoondochter of stiefdochter
beau-fils|ربيب|stiefzoon
beau-frère|صهر|zwager
belle-sœur|سلفة|schoonzus
Fermer cette branche|إغلاق هذا الفرع|Deze tak sluiten
Couleurs des familles|ألوان العائلات|Kleuren van de families
Réduire|تصغير|Uitzoomen
Agrandir|تكبير|Inzoomen
Plein écran|ملء الشاشة|Volledig scherm
Plein écran, en paysage sur téléphone|ملء الشاشة|Volledig scherm
Menu|القائمة|Menu
Zone à garder|المنطقة المحتفظ بها|Te behouden deel
Corbeille|سلة المحذوفات|Prullenbak
Mettre cette fiche à la corbeille ?|نقل هذه البطاقة إلى سلة المحذوفات؟|Deze kaart naar de prullenbak verplaatsen?
Mettre à la corbeille|نقل إلى سلة المحذوفات|Naar prullenbak
Elle disparaît de l'arbre, avec ses photos et ses anecdotes. Tu pourras la réintégrer tant que la corbeille n'est pas vidée.|ستختفي من الشجرة مع صورها وذكرياتها. يمكنك استرجاعها ما دامت السلة لم تُفرَّغ.|Ze verdwijnt uit de stamboom, met foto's en anekdotes. Je kunt haar terugzetten zolang de prullenbak niet is geleegd.
Ses enfants restent dans l'arbre.|يبقى أبناؤه في الشجرة.|De kinderen blijven in de stamboom.
C'est un doublon ?|هل هي بطاقة مكررة؟|Is dit een dubbele kaart?
Fusionner garde les liens, les photos et les infos des deux fiches.|الدمج يحتفظ بروابط وصور ومعلومات البطاقتين.|Samenvoegen bewaart de verbanden, foto's en gegevens van beide kaarten.
Touche la fiche à garder : celle-ci sera fusionnée dedans.|المس البطاقة التي ستبقى: ستُدمج هذه فيها.|Tik op de kaart die blijft: deze wordt daarin samengevoegd.
Touche encore pour fusionner dans cette fiche|المس مرة أخرى للدمج في هذه البطاقة|Tik nog eens om samen te voegen
Les fiches supprimées ou fusionnées attendent ici. Tu peux les réintégrer tant que la corbeille n'est pas vidée.|البطاقات المحذوفة أو المدمجة توجد هنا. يمكنك استرجاعها ما دامت السلة لم تُفرَّغ.|Verwijderde of samengevoegde kaarten staan hier. Je kunt ze terugzetten zolang de prullenbak niet is geleegd.
La corbeille est vide.|السلة فارغة.|De prullenbak is leeg.
Réintégrer|استرجاع|Terugzetten
Supprimer définitivement|حذف نهائي|Definitief verwijderen
Fiche mise à la corbeille|نُقلت البطاقة إلى السلة|Kaart in de prullenbak
Fiche réintégrée dans l'arbre|استُرجعت البطاقة|Kaart teruggezet
Doublon fusionné|دُمجت البطاقة المكررة|Dubbele kaart samengevoegd
supprimée|محذوفة|verwijderd
Carte|الخريطة|Kaart
Quiz|مسابقة|Quiz
Métier|المهنة|Beroep
Vit à|يعيش في|Woont in
Ville actuelle|المدينة الحالية|Huidige woonplaats
Métier et ville : visibles par la famille proche seulement.|المهنة والمدينة: تراهما العائلة القريبة فقط.|Beroep en woonplaats: alleen zichtbaar voor naaste familie.
Souvenirs audio|ذكريات صوتية|Audioherinneringen
Enregistrer un souvenir|تسجيل ذكرى صوتية|Herinnering opnemen
▶ Écouter|▶ استماع|▶ Luisteren
Un souvenir audio|ذكرى صوتية|Een audioherinnering
Des idées de questions|أفكار لأسئلة|Ideeën voor vragen
● Enregistrer|● تسجيل|● Opnemen
■ Arrêter|■ إيقاف|■ Stoppen
● Recommencer|● إعادة|● Opnieuw
Demande l'accord de la personne avant d'enregistrer.|اطلب موافقة الشخص قبل التسجيل.|Vraag toestemming voordat je opneemt.
Ou choisis un fichier audio (message WhatsApp, dictaphone…)|أو اختر ملفا صوتيا (رسالة واتساب، مسجل…)|Of kies een audiobestand (WhatsApp-bericht, dictafoon…)
Titre|العنوان|Titel
Raconte ton enfance : la maison, l'école, les jeux.|احكِ عن طفولتك: البيت، المدرسة، الألعاب.|Vertel over je jeugd: het huis, de school, de spelletjes.
Comment as-tu rencontré ton mari ou ta femme ?|كيف تعرفت على زوجك أو زوجتك؟|Hoe heb je je man of vrouw ontmoet?
Comment s'est passée l'arrivée en France ?|كيف كان الوصول إلى بلد المهجر؟|Hoe was de aankomst in het nieuwe land?
Quel souvenir gardes-tu de tes parents et grands-parents ?|ماذا تتذكر عن والديك وأجدادك؟|Wat herinner je je van je ouders en grootouders?
Quelle recette, chanson ou histoire veux-tu transmettre ?|أي وصفة أو أغنية أو قصة تريد أن تنقلها؟|Welk recept, lied of verhaal wil je doorgeven?
Souvenir enregistré|حُفظت الذكرى الصوتية|Herinnering opgeslagen
Souvenir supprimé|حُذفت الذكرى الصوتية|Herinnering verwijderd
Autorise le micro pour enregistrer|اسمح باستعمال الميكروفون للتسجيل|Geef toegang tot de microfoon om op te nemen
Enregistrement impossible sur cet appareil : choisis un fichier|التسجيل غير ممكن على هذا الجهاز: اختر ملفا|Opnemen kan niet op dit apparaat: kies een bestand
Ce téléphone ne sait pas lire cet enregistrement|هذا الهاتف لا يستطيع تشغيل هذا التسجيل|Dit toestel kan deze opname niet afspelen
Fichier trop lourd : 4 Mo au plus|الملف كبير جدا: 4 ميغا على الأكثر|Bestand te groot: maximaal 4 MB
nouveau souvenir audio|ذكرى صوتية جديدة|nieuwe audioherinnering
Nouveau souvenir audio|ذكرى صوتية جديدة|Nieuwe audioherinnering
Souvenir audio supprimé|حُذفت الذكرى الصوتية|Audioherinnering verwijderd
Personnes sur la photo :|الأشخاص في الصورة:|Personen op de foto:
Qui est sur la photo ?|من في الصورة؟|Wie staat er op de foto?
Si un enfant est sur la photo, seules les personnes qui peuvent le voir verront cette photo.|إذا كان في الصورة طفل، فلن يراها إلا من يحق له رؤيته.|Staat er een kind op, dan zien alleen personen met toegang tot dat kind deze foto.
Personnes enregistrées|حُفظ الأشخاص|Personen opgeslagen
Retirer|إزالة|Weghalen
Quiz de la famille|مسابقة العائلة|Familiequiz
10 questions : reconnaître une photo, un lien de famille, un parent.|10 أسئلة: التعرف على صورة أو قرابة أو والد.|10 vragen: herken een foto, een familieband, een ouder.
Tout l'arbre (plus difficile)|كل الشجرة (أصعب)|Hele stamboom (moeilijker)
Commencer|ابدأ|Beginnen
Rejouer|العب مرة أخرى|Opnieuw spelen
Résultat|النتيجة|Resultaat
Bravo, sans faute !|أحسنت، بدون خطأ!|Bravo, alles goed!
Bien joué !|أحسنت!|Goed gedaan!
Tu feras mieux la prochaine fois !|ستكون أفضل في المرة القادمة!|Volgende keer beter!
Bonne réponse !|إجابة صحيحة!|Goed!
Raté !|خطأ!|Fout!
Qui est sur cette photo ?|من في هذه الصورة؟|Wie staat er op deze foto?
Qui est cette personne pour toi ?|ما قرابة هذا الشخص بك؟|Wat is deze persoon van jou?
Qui est sa mère ?|من هي أمه؟|Wie is de moeder?
Qui est son père ?|من هو أبوه؟|Wie is de vader?
Pas encore assez de fiches complètes pour jouer|لا توجد بطاقات كافية للعب بعد|Nog niet genoeg volledige kaarten om te spelen
Carte de la famille|خريطة العائلة|Familiekaart
Lieux de naissance|أماكن الميلاد|Geboorteplaatsen
Où l'on vit aujourd'hui|أين نعيش اليوم|Waar we nu wonen
Aucun lieu noté pour l'instant.|لا توجد أماكن مسجلة بعد.|Nog geen plaatsen ingevuld.
Ouvrir l'album|فتح الألبوم|Album openen
Zoom in|تكبير|Inzoomen
Zoom out|تصغير|Uitzoomen
Livre|الكتاب|Boek
Livre de famille|كتاب العائلة|Familieboek
Titre du livre|عنوان الكتاب|Titel van het boek
Quelle partie de la famille ?|أي جزء من العائلة؟|Welk deel van de familie?
Les descendants d'une personne|ذرية شخص|De nakomelingen van een persoon
Descendants de|ذرية|Nakomelingen van
Photos des albums|صور الألبومات|Foto's uit de albums
Métiers|المهن|Beroepen
Moins de 18 ans : sans date ni photo|أقل من 18 سنة: بدون تاريخ ولا صورة|Jonger dan 18: zonder datum of foto
Plusieurs foyers par page, pour économiser le papier|عدة أسر في الصفحة، لتوفير الورق|Meerdere gezinnen per pagina, om papier te sparen
Langue du livre|لغة الكتاب|Taal van het boek
Créer le livre|إنشاء الكتاب|Boek maken
Enregistrer en PDF ou imprimer|حفظ PDF أو طباعة|Opslaan als pdf of afdrukken
Dans la fenêtre d'impression, choisis « Enregistrer au format PDF », sans marges ni en-têtes.|في نافذة الطباعة، اختر «حفظ بتنسيق PDF»، بدون هوامش ولا رؤوس.|Kies in het afdrukvenster ‘Opslaan als pdf’, zonder marges en kopteksten.
Aucun foyer avec enfants : choisis une autre personne.|لا توجد أسرة لها أبناء: اختر شخصا آخر.|Geen gezin met kinderen: kies een andere persoon.
L'arbre en bref|الشجرة باختصار|De stamboom in het kort
Index des noms|فهرس الأسماء|Namenregister
JPG, PNG, HEIC, TIFF, WebP, RAW (NEF, CR2, ARW, DNG…) : converti en JPG automatiquement.|JPG وPNG وHEIC وTIFF وWebP وRAW: تُحوَّل تلقائيا إلى JPG.|JPG, PNG, HEIC, TIFF, WebP, RAW: automatisch omgezet naar JPG.
Conversion de la photo…|جارٍ تحويل الصورة…|Foto wordt omgezet…
Pas de connexion : réessaie|لا يوجد اتصال: أعد المحاولة|Geen verbinding: probeer opnieuw
RAW converti en JPG.|حُوّل RAW إلى JPG.|RAW omgezet naar JPG.
HEIC converti en JPG.|حُوّل HEIC إلى JPG.|HEIC omgezet naar JPG.
TIFF converti en JPG.|حُوّل TIFF إلى JPG.|TIFF omgezet naar JPG.
RAW converti, mais son aperçu est petit : un export JPG sera plus net.|حُوّل RAW لكن الصورة المضمّنة صغيرة: تصدير JPG أوضح.|RAW omgezet, maar het voorbeeld is klein: een JPG-export is scherper.
Ce RAW ne contient pas d'aperçu JPG : exporte-le en JPG|لا يحتوي هذا RAW على صورة JPG: صدّره بصيغة JPG|Deze RAW bevat geen JPG-voorbeeld: exporteer als JPG
Conjoints|الأزواج|Partners
Montrer ou cacher les maris et femmes|إظهار الأزواج والزوجات أو إخفاؤهم|Echtgenoten tonen of verbergen
Retour|رجوع|Terug
Moi|أنا|Ik
Revenir à la personne vue juste avant|العودة إلى الشخص السابق|Terug naar de vorige persoon
Revenir à l'arbre|العودة إلى الشجرة|Terug naar de stamboom
← Revenir à l'arbre|العودة إلى الشجرة|← Terug naar de stamboom
Voir ses frères et sœurs|عرض إخوته وأخواته|Broers en zussen tonen
Voir mes frères et sœurs|عرض إخوتي وأخواتي|Mijn broers en zussen tonen
Fratrie|الإخوة|Broers/zussen
Statut non précisé|الحالة غير محددة|Status niet opgegeven
montrer le conjoint|إظهار الزوج(ة)|partner tonen
cacher le conjoint|إخفاء الزوج(ة)|partner verbergen
Conjoint caché, le signe le fait revenir|أُخفي الزوج(ة)، اضغط العلامة لإظهاره|Partner verborgen, tik op het teken om te tonen
Divorcé|مطلّق|Gescheiden
Divorcée|مطلّقة|Gescheiden
Divorcé(e)|مطلّق(ة)|Gescheiden
Séparé|منفصل|Uit elkaar
Séparée|منفصلة|Uit elkaar
Séparé(e)|منفصل(ة)|Uit elkaar
Formule رحمه الله :|عبارة رحمه الله:|Formule رحمه الله:
affichée|ظاهرة|getoond
retirée|محذوفة|verwijderd
Installer l'appli|تثبيت التطبيق|App installeren
Installer|تثبيت|Installeren
Mets l'arbre sur ton écran d'accueil, avec son icône.|ضع الشجرة على شاشتك الرئيسية مع أيقونتها.|Zet de stamboom op je beginscherm, met een icoon.
Ouvre cette page dans Safari|افتح هذه الصفحة في Safari|Open deze pagina in Safari
Touche Partager|اضغط على مشاركة|Tik op Deel
Choisis « Sur l'écran d'accueil »|اختر «إضافة إلى الشاشة الرئيسية»|Kies ‘Zet op beginscherm’
Touche Ajouter|اضغط على إضافة|Tik op Voeg toe
Touche le menu ⋮ du navigateur|اضغط على قائمة المتصفح ⋮|Tik op het menu ⋮ van de browser
Choisis « Ajouter à l'écran d'accueil » ou « Installer »|اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت»|Kies ‘Toevoegen aan startscherm’ of ‘Installeren’
Confirme|أكّد|Bevestig
Dans Chrome ou Edge, ouvre le menu du navigateur|في Chrome أو Edge، افتح قائمة المتصفح|Open in Chrome of Edge het browsermenu
Choisis « Installer » ou « Créer un raccourci »|اختر «تثبيت» أو «إنشاء اختصار»|Kies ‘Installeren’ of ‘Snelkoppeling maken’
Garde cette fenêtre ouverte pendant ces étapes : elle prépare ton accès personnel.|أبقِ هذه النافذة مفتوحة أثناء هذه الخطوات: إنها تُعدّ دخولك الشخصي.|Laat dit venster open tijdens deze stappen: het bereidt je persoonlijke toegang voor.
Appli installée|تم تثبيت التطبيق|App geïnstalleerd
Un problème, une idée ?|مشكلة أو اقتراح؟|Een probleem of idee?
Signaler une erreur ou un bug|الإبلاغ عن خطأ أو عطل|Een fout of bug melden
Explique précisément ce qui s'est passé : la fiche concernée, ce que tu as fait et ce qui s'est affiché. Ajoute si possible une capture d'écran.|اشرح بدقة ما حدث: البطاقة المعنية، وما قمت به، وما ظهر على الشاشة. وأرفق لقطة شاشة إن أمكن.|Leg precies uit wat er gebeurde: om welke kaart het gaat, wat je deed en wat er op het scherm verscheen. Voeg zo mogelijk een schermafbeelding toe.
Sur la capture, cache l'adresse de la page : elle peut contenir ton accès personnel.|أخفِ عنوان الصفحة في اللقطة: فقد يحتوي على رابط دخولك الشخصي.|Verberg het webadres op de afbeelding: daar kan je persoonlijke toegang in staan.
Signaler par e-mail|الإبلاغ بالبريد الإلكتروني|Melden per e-mail
Proposer une suggestion|تقديم اقتراح|Een suggestie doen
Une idée pour améliorer ou compléter l'application ? Toutes les suggestions sont les bienvenues.|هل لديك فكرة لتحسين التطبيق أو إكماله؟ كل الاقتراحات مرحّب بها.|Heb je een idee om de app te verbeteren of aan te vullen? Alle suggesties zijn welkom.
Proposer par e-mail|إرسال الاقتراح بالبريد الإلكتروني|Voorstellen per e-mail
Ou écris directement à :|أو راسلنا مباشرة على:|Of schrijf rechtstreeks naar:
erreur ou bug|خطأ أو عطل|fout of bug
suggestion|اقتراح|suggestie
Fiche concernée :|البطاقة المعنية:|Betreffende kaart:
Ce que j'ai fait :|ما قمت به:|Wat ik deed:
Ce qui s'est affiché :|ما ظهر على الشاشة:|Wat er verscheen:
Téléphone ou ordinateur :|هاتف أو حاسوب:|Telefoon of computer:
Mon idée :|فكرتي:|Mijn idee:
Reprendre le nom du père :|أخذ اسم الأب العائلي:|Achternaam van vader overnemen:
Reprendre le nom de la mère :|أخذ اسم الأم العائلي:|Achternaam van moeder overnemen:
Reprendre le nom du parent :|أخذ الاسم العائلي للوالد(ة):|Achternaam van ouder overnemen:
Nom repris : pense à enregistrer|أُخذ الاسم: لا تنس الحفظ|Naam overgenomen: vergeet niet op te slaan
Donner ce nom à ses enfants sans nom :|إعطاء هذا الاسم للأبناء الذين ليس لهم اسم عائلي:|Deze naam geven aan kinderen zonder achternaam:
Noms enregistrés|تم حفظ الأسماء|Namen opgeslagen
décédé(e)|متوفى(ة)|overleden
Enfant de|ابن(ة)|Kind van
Union avec|الزواج مع|Relatie met
Parent de|والد(ة)|Ouder van
Détacher ne supprime personne. Tout peut être annulé dans « À valider ».|الفصل لا يحذف أي شخص. يمكن التراجع عن كل شيء في «للمصادقة».|Losmaken verwijdert niemand. Alles kan ongedaan worden gemaakt bij ‘Goed te keuren’.
Aucun lien.|لا توجد روابط.|Geen verbanden.
Fusionner avec un doublon|دمج مع بطاقة مكررة|Samenvoegen met een dubbele kaart
Cette fiche est gardée. Elle récupère les liens et les infos manquantes de l'autre, qui disparaît.|تُحفظ هذه البطاقة وتأخذ الروابط والمعلومات الناقصة من الأخرى التي تختفي.|Deze kaart blijft. Ze neemt de verbanden en ontbrekende gegevens over van de andere, die verdwijnt.
Prénom et nom du doublon|الاسم الشخصي والعائلي للبطاقة المكررة|Voor- en achternaam van de dubbele kaart
Détacher de ces parents|فصل عن هذين الوالدين|Losmaken van deze ouders
Lien retiré|أُزيل الرابط|Verband verwijderd
: lien retiré|: أُزيل الرابط|: verband verwijderd
Fiche supprimée|حُذفت البطاقة|Kaart verwijderd
Doublon|البطاقة المكررة|Dubbele kaart
fusionné dans cette fiche|دُمجت في هذه البطاقة|samengevoegd met deze kaart
Voir en grand|عرض مكبّر|Groot bekijken
Photo concernée|الصورة المعنية|Betreffende foto
Photo proposée|الصورة المقترحة|Voorgestelde foto
Photo désépinglée|أُلغي تثبيت الصورة|Foto losgemaakt
Anecdote supprimée :|ذكرى محذوفة:|Anekdote verwijderd:
Anecdote modifiée. Avant :|ذكرى معدّلة. قبل:|Anekdote gewijzigd. Vóór:
Après :|بعد:|Na:
Après|بعد|Na
Avant|قبل|Voor
Arbre très large : ferme des branches pour un texte plus lisible|الشجرة عريضة جدا: أغلق بعض الفروع ليصبح النص أوضح|Heel brede stamboom: sluit takken voor leesbaardere tekst
Export complet|تصدير كامل|Volledige export
Un fichier ZIP avec l'arbre à jour, toutes les photos, les souvenirs audio et les anecdotes. Sert de sauvegarde, et pour Ancestry en passant par RootsMagic. Les notes « visible par moi seul » n'y sont pas.|ملف ZIP يضم الشجرة المحدّثة وكل الصور والتسجيلات الصوتية والذكريات. يصلح كنسخة احتياطية، ولموقع Ancestry عبر RootsMagic. ولا يتضمن الملاحظات المرئية لي وحدي.|Een ZIP-bestand met de bijgewerkte stamboom, alle foto's, geluidsopnamen en anekdotes. Dient als back-up, en voor Ancestry via RootsMagic. Notities die alleen jij ziet zitten er niet in.
Facultatif : photos d'origine|اختياري: الصور الأصلية|Optioneel: originele foto's
Sur ton ordinateur, choisis le fichier Ancestry (.zip ou .ged) et le dossier Famille Mazouz_media. Sinon, l'export prend les photos de l'appli.|على حاسوبك، اختر ملف Ancestry (بصيغة zip أو ged) ومجلد Famille Mazouz_media. وإلا فسيأخذ التصدير صور التطبيق.|Kies op je computer het Ancestry-bestand (.zip of .ged) en de map Famille Mazouz_media. Anders gebruikt de export de foto's uit de app.
Préparer l'export|تحضير التصدير|Export voorbereiden
Fichier Ancestry|ملف Ancestry|Ancestry-bestand
Dossier des photos|مجلد الصور|Map met foto's
Fichier Ancestry lu.|تمت قراءة ملف Ancestry.|Ancestry-bestand gelezen.
Fichier non reconnu.|ملف غير معروف.|Bestand niet herkend.
Création du ZIP…|جارٍ إنشاء ملف ZIP…|ZIP wordt gemaakt…
Export interrompu : vérifie internet, puis réessaie.|توقف التصدير: تحقق من الإنترنت ثم أعد المحاولة.|Export onderbroken: controleer je internet en probeer opnieuw.
Photo précédente|الصورة السابقة|Vorige foto
Photo suivante|الصورة التالية|Volgende foto
Grande photo indisponible pour l'instant|الصورة الكبيرة غير متاحة حاليا|Grote foto nu niet beschikbaar
La plus récente s'affichera|ستظهر أحدث صورة|De nieuwste wordt getoond
Vider la corbeille|إفراغ السلة|Prullenbak legen
Vider la corbeille ?|إفراغ السلة؟|Prullenbak legen?
Impossible de revenir en arrière ensuite.|لا يمكن التراجع بعد ذلك.|Daarna kun je niet meer terug.
Les photos et anecdotes de ces fiches seront effacées aussi.|ستُمحى أيضا صور هذه البطاقات وذكرياتها.|De foto's en anekdotes van deze kaarten worden ook gewist.
Fiche supprimée définitivement|حُذفت البطاقة نهائيا|Kaart definitief verwijderd
Corbeille vidée|أُفرغت السلة|Prullenbak geleegd
Droits complets : la personne voit tout, modifie tout, valide et invite. Toi seul peux donner ou retirer ces droits.|صلاحيات كاملة: يرى الشخص كل شيء ويعدّله ويصادق ويدعو. أنت وحدك تمنح هذه الصلاحيات أو تسحبها.|Volledige rechten: de persoon ziet en wijzigt alles, keurt goed en nodigt uit. Alleen jij kunt deze rechten geven of intrekken.
Photos Ancestry|صور Ancestry|Ancestry-foto's
Ajoute d'un coup les photos téléchargées depuis Ancestry.|أضف دفعة واحدة الصور المحمّلة من Ancestry.|Voeg in één keer de foto's toe die je van Ancestry hebt gedownload.
Importer les photos|استيراد الصور|Foto's importeren
Sauvegarde|نسخة احتياطية|Back-up
Export complet, avec photos|تصدير كامل مع الصور|Volledige export, met foto's
Arbre et anecdotes seulement (.ged)|الشجرة والذكريات فقط (ged)|Alleen stamboom en anekdotes (.ged)
Si ton code a été vu par quelqu'un, change-le : l'ancien ne marchera plus.|إذا رأى أحد رمزك فغيّره: لن يعمل الرمز القديم بعد ذلك.|Als iemand je code heeft gezien, verander hem: de oude werkt dan niet meer.
C'est fait. Rien à saisir ici : cet appareil est déjà à jour. Copie ce lien et garde-le en lieu sûr : il sert à ouvrir l'arbre sur un autre appareil, et ne s'affichera plus.|تم. لا شيء تدخله هنا: هذا الجهاز محدّث. انسخ هذا الرابط واحفظه في مكان آمن: يُستعمل لفتح الشجرة على جهاز آخر ولن يظهر مجددا.|Klaar. Je hoeft hier niets in te vullen: dit apparaat is al bijgewerkt. Kopieer deze link en bewaar hem veilig: je gebruikt hem om de stamboom op een ander apparaat te openen, en hij wordt niet meer getoond.
Voici ton accès à l'arbre de la famille. Lien personnel, ne le transmets pas :|هذا رابط دخولك إلى شجرة العائلة. إنه شخصي، فلا ترسله لأحد:|Dit is je toegang tot de familiestamboom. Persoonlijke link, stuur hem niet door:
Droits complets donnés|مُنحت الصلاحيات الكاملة|Volledige rechten gegeven
Droits complets retirés|سُحبت الصلاحيات الكاملة|Volledige rechten ingetrokken
Plein écran refusé par ce navigateur|هذا المتصفح يرفض ملء الشاشة|Volledig scherm geweigerd door deze browser
Doublon possible|تكرار محتمل|Mogelijk dubbel
Déplacer ce lieu|نقل هذا المكان|Deze plaats verplaatsen
Le nom des lieux est envoyé à OpenStreetMap pour les trouver, jamais le nom des personnes.|تُرسل أسماء الأماكن إلى OpenStreetMap للعثور عليها، ولا تُرسل أسماء الأشخاص أبدا.|Plaatsnamen worden naar OpenStreetMap gestuurd om ze te vinden, nooit namen van personen.
Placer automatiquement|تحديد تلقائي|Automatisch plaatsen
Placer à la main|تحديد يدوي|Handmatig plaatsen
Touche la carte au bon endroit|اضغط على المكان الصحيح في الخريطة|Tik op de juiste plek op de kaart
Lieu placé|حُدّد المكان|Plaats gezet
Importer les photos Ancestry|استيراد صور Ancestry|Ancestry-foto's importeren
Tu peux relancer l'import sans créer de doublon. À faire sur l'ordinateur où se trouvent les photos. Les originaux ne bougent pas : seules de petites copies sont envoyées.|يمكنك إعادة الاستيراد دون إنشاء تكرار. افعل ذلك على الحاسوب الذي توجد فيه الصور. تبقى الأصول في مكانها: تُرسل نسخ صغيرة فقط.|Je kunt opnieuw importeren zonder dubbele foto's. Doe dit op de computer waar de foto's staan. De originelen blijven staan: alleen kleine kopieën worden verstuurd.
1. Le fichier Ancestry|1. ملف Ancestry|1. Het Ancestry-bestand
Famille Mazouz.ged (dézippé) ou le .zip d'Ancestry|Famille Mazouz.ged (بعد فك الضغط) أو ملف zip من Ancestry|Famille Mazouz.ged (uitgepakt) of het .zip-bestand van Ancestry
2. Le dossier des photos|2. مجلد الصور|2. De map met foto's
Choisis Famille Mazouz_media. Le navigateur demande une confirmation : accepte.|اختر Famille Mazouz_media. سيطلب المتصفح تأكيدا: وافق.|Kies Famille Mazouz_media. De browser vraagt om bevestiging: ga akkoord.
Importer|استيراد|Importeren
Arrêter|إيقاف|Stoppen
Non trouvées, à ajouter à la main|غير موجودة، تُضاف يدويا|Niet gevonden, handmatig toe te voegen
Association des photos aux personnes…|جارٍ ربط الصور بالأشخاص…|Foto's worden aan personen gekoppeld…
Fichier non reconnu : choisis Famille Mazouz.ged ou le .zip d'Ancestry.|ملف غير معروف: اختر Famille Mazouz.ged أو ملف zip من Ancestry.|Bestand niet herkend: kies Famille Mazouz.ged of het .zip-bestand van Ancestry.
Aucune photo dans ce dossier.|لا توجد صور في هذا المجلد.|Geen foto's in deze map.
Pour inviter : ouvre la fiche de la personne, puis Plus… et « Inviter ». Le lien est personnel.|للدعوة: افتح بطاقة الشخص ثم «المزيد…» و«دعوة». الرابط شخصي.|Uitnodigen: open de kaart van de persoon, dan Meer… en ‘Uitnodigen’. De link is persoonlijk.
Droits complets : la personne voit tout, modifie tout, valide et invite. Toi seul peux donner ou retirer ces droits. Attention : ses modifications sont publiées sans validation.|صلاحيات كاملة: يرى الشخص كل شيء ويعدّله ويصادق ويدعو. أنت وحدك تمنح هذه الصلاحيات أو تسحبها. انتبه: تُنشر تعديلاته دون مصادقة.|Volledige rechten: de persoon ziet en wijzigt alles, keurt goed en nodigt uit. Alleen jij kunt deze rechten geven of intrekken. Let op: zijn of haar wijzigingen verschijnen zonder goedkeuring.
Sa famille proche|عائلته القريبة|Naaste familie
Parents, enfants, conjoint, frères et sœurs, grands-parents|الوالدان والأبناء والزوج(ة) والإخوة والأجداد|Ouders, kinderen, partner, broers en zussen, grootouders
Toute sa branche|كل فرعه|De hele tak
Ses ancêtres, leurs descendants et les conjoints|أجداده وذريتهم والأزواج|Voorouders, hun nakomelingen en de partners
Il ou elle peut proposer partout|يمكنه الاقتراح في كل مكان|Kan overal voorstellen doen
Droits|الصلاحيات|Rechten
Droits modifiés|عُدّلت الصلاحيات|Rechten gewijzigd
Que peut-il ou elle corriger ?|ما الذي يمكنه تصحيحه؟|Wat mag hij of zij verbeteren?
Rien n'est publié sans ta validation.|لا يُنشر أي شيء دون مصادقتك.|Niets verschijnt zonder jouw goedkeuring.
Langue du message|لغة الرسالة|Taal van het bericht
Créer le lien|إنشاء الرابط|Link maken
Message prêt|الرسالة جاهزة|Bericht klaar
Envoyer par WhatsApp|إرسال عبر واتساب|Versturen via WhatsApp
Autre moyen|وسيلة أخرى|Andere manier
Message copié|نُسخت الرسالة|Bericht gekopieerd
Copie impossible : sélectionne le message|تعذر النسخ: حدّد الرسالة|Kopiëren lukt niet: selecteer het bericht
WhatsApp s'ouvre : choisis le contact, puis envoie. Ce lien ne s'affichera plus ensuite. Tu peux le retirer dans Invitations.|يُفتح واتساب: اختر جهة الاتصال ثم أرسل. لن يظهر هذا الرابط مجددا. يمكنك إلغاؤه في الدعوات.|WhatsApp opent: kies het contact en verstuur. Deze link wordt daarna niet meer getoond. Je kunt hem intrekken bij Uitnodigingen.
Réponse :|الرد:|Antwoord:
Tout accepter|قبول الكل|Alles goedkeuren
Confirmer : tout publier ?|تأكيد: نشر الكل؟|Bevestigen: alles publiceren?
Tout est publié|نُشر الكل|Alles is gepubliceerd
Un petit mot pour expliquer (facultatif)|كلمة قصيرة للتوضيح (اختياري)|Een korte uitleg (optioneel)
Confirmer le refus|تأكيد الرفض|Weigering bevestigen
🔔 Notifications|🔔 الإشعارات|🔔 Meldingen
Sur iPhone, installe d'abord l'appli, puis ouvre-la avec son icône pour activer les notifications.|على آيفون، ثبّت التطبيق أولا ثم افتحه من أيقونته لتفعيل الإشعارات.|Installeer op iPhone eerst de app en open hem via het icoon om meldingen aan te zetten.
Ce navigateur ne permet pas les notifications.|هذا المتصفح لا يدعم الإشعارات.|Deze browser ondersteunt geen meldingen.
Les notifications sont bloquées pour ce site : autorise-les dans les réglages du navigateur.|الإشعارات محظورة لهذا الموقع: اسمح بها في إعدادات المتصفح.|Meldingen zijn geblokkeerd voor deze site: sta ze toe in de browserinstellingen.
Activées sur cet appareil : tu es prévenu quand il y a des modifications à valider.|مفعّلة على هذا الجهاز: ستُخبَر عند وجود تعديلات للمصادقة.|Aan op dit apparaat: je krijgt bericht als er wijzigingen goed te keuren zijn.
Envoyer un essai|إرسال تجربة|Test versturen
Désactiver|تعطيل|Uitzetten
Essai envoyé : la notification arrive dans quelques secondes|أُرسلت التجربة: يصل الإشعار خلال ثوان|Test verstuurd: de melding komt binnen enkele seconden
Sois prévenu sur cet appareil quand il y a des modifications à valider.|احصل على إشعار على هذا الجهاز عند وجود تعديلات للمصادقة.|Krijg op dit apparaat bericht als er wijzigingen goed te keuren zijn.
Activer les notifications|تفعيل الإشعارات|Meldingen aanzetten
Notifications activées|فُعّلت الإشعارات|Meldingen staan aan
Le service de notifications ne répond pas : réessaie dans une minute|خدمة الإشعارات لا تستجيب: أعد المحاولة بعد دقيقة|De meldingsdienst reageert niet: probeer het over een minuut opnieuw
Activation impossible sur cet appareil|تعذر التفعيل على هذا الجهاز|Aanzetten lukt niet op dit apparaat
Nom de jeune fille|الاسم العائلي قبل الزواج|Meisjesnaam
Nom d'épouse|اسم عائلة الزوج|Naam van echtgenoot
Nom d'épouse :|اسم عائلة الزوج:|Naam van echtgenoot:
Reprendre le nom du mari :|أخذ اسم الزوج العائلي:|Achternaam van echtgenoot overnemen:
est son nom d'épouse, pas son nom de jeune fille|هو اسم زوجها وليس اسمها قبل الزواج|is de naam van haar man, niet haar meisjesnaam
Inviter plusieurs personnes|دعوة عدة أشخاص|Meerdere personen uitnodigen
Reprendre l'envoi|متابعة الإرسال|Verder met versturen
Oncles et tantes|الأعمام والأخوال|Ooms en tantes
Cousins|أبناء الأعمام والأخوال|Neven en nichten
Neveux et nièces|أبناء الإخوة|Kinderen van broers en zussen
Ajoute un groupe, puis décoche ou cherche d'autres personnes.|أضف مجموعة، ثم ألغِ تحديد من لا تريد أو ابحث عن آخرين.|Voeg een groep toe, vink personen uit of zoek er andere bij.
Les moins de 18 ans et les personnes décédées ne sont pas proposés. Les personnes déjà invitées ne sont pas ajoutées par les groupes.|لا يُقترح من هم دون 18 سنة ولا المتوفون. ولا تضيف المجموعات من سبقت دعوتهم.|Minderjarigen en overledenen worden niet voorgesteld. Groepen voegen geen personen toe die al zijn uitgenodigd.
déjà invité(e)|سبقت دعوته(ا)|al uitgenodigd
Créer les liens|إنشاء الروابط|Links maken
Envoyer les invitations|إرسال الدعوات|Uitnodigingen versturen
Un lien par personne : vérifie bien le contact avant d'envoyer.|رابط لكل شخص: تأكد من جهة الاتصال قبل الإرسال.|Eén link per persoon: controleer het contact voor je verstuurt.
Garde cet onglet ouvert : ces liens ne s'afficheront plus après « Terminé ».|أبقِ هذه الصفحة مفتوحة: لن تظهر هذه الروابط بعد «تم».|Laat dit tabblad open: na ‘Klaar’ worden deze links niet meer getoond.
Renvoyer|إعادة الإرسال|Opnieuw sturen
Copie impossible sur cet appareil|تعذر النسخ على هذا الجهاز|Kopiëren lukt niet op dit apparaat
Certains liens ne sont pas envoyés : terminer quand même ?|بعض الروابط لم تُرسل: هل تريد الإنهاء؟|Sommige links zijn niet verstuurd: toch afronden?
2e prénom|الاسم الشخصي الثاني|Tweede voornaam
2e prénom :|الاسم الشخصي الثاني:|Tweede voornaam:
Découvrir|اكتشف|Ontdekken
Recettes et traditions|وصفات وتقاليد|Recepten en tradities
Les plats et coutumes de la famille|أطباق العائلة وعاداتها|Gerechten en gebruiken van de familie
Frise de la famille|الخط الزمني للعائلة|Tijdlijn van de familie
Naissances et décès, décennie par décennie|المواليد والوفيات، عقدا بعد عقد|Geboorten en overlijdens per decennium
La famille en chiffres|العائلة بالأرقام|De familie in cijfers
Prénoms, générations, villes…|أسماء وأجيال ومدن…|Voornamen, generaties, steden…
Où la famille est née, où elle vit|أين وُلدت العائلة وأين تعيش|Waar de familie geboren is en woont
10 questions pour jouer ensemble|10 أسئلة للعب معا|10 vragen om samen te spelen
Tout l'arbre, pas seulement mes proches et cousins|كل الشجرة، لا الأقارب وأبناء العمومة فقط|De hele stamboom, niet alleen naasten en neven
Les dates de mariage ne sont pas dans l'arbre.|تواريخ الزواج غير موجودة في الشجرة.|Trouwdatums staan niet in de stamboom.
Aucune date pour l'instant.|لا توجد تواريخ حتى الآن.|Nog geen datums.
personnes|أشخاص|personen
générations|أجيال|generaties
foyers|أسر|gezinnen
personnes décédées|متوفون|overleden personen
avec une date de naissance|لهم تاريخ ميلاد|met een geboortedatum
avec une photo visible|لهم صورة ظاهرة|met een zichtbare foto
La plus grande fratrie|أكبر مجموعة إخوة|Het grootste gezin
Doyen ou doyenne|الأكبر سنا|De oudste
Parmi les personnes dont la date est connue.|من بين الأشخاص المعروف تاريخ ميلادهم.|Onder de personen met een bekende datum.
Prénoms féminins les plus donnés|أكثر الأسماء النسائية شيوعا|Populairste vrouwennamen
Prénoms masculins les plus donnés|أكثر الأسماء الرجالية شيوعا|Populairste mannennamen
Noms de famille|الأسماء العائلية|Achternamen
Naissances par décennie|المواليد حسب العقد|Geboorten per decennium
Recette|وصفة|Recept
Tradition|تقليد|Traditie
Rien pour l'instant. Commence par le plat que tout le monde réclame !|لا شيء حتى الآن. ابدأ بالطبق الذي يطلبه الجميع!|Nog niets. Begin met het gerecht waar iedereen om vraagt!
Transmis par|نقله إلينا|Doorgegeven door
Enregistrer sa voix|تسجيل صوته(ا)|Zijn of haar stem opnemen
Supprimé|حُذف|Verwijderd
Ajouter une recette ou une tradition|إضافة وصفة أو تقليد|Een recept of traditie toevoegen
C'est…|هذا…|Dit is…
Une recette|وصفة|Een recept
Une tradition|تقليد|Een traditie
Ingrédients, étapes, ou l'histoire de cette coutume|المكونات والمراحل، أو قصة هذه العادة|Ingrediënten, stappen, of het verhaal achter dit gebruik
Qui l'a transmise ? (facultatif)|من نقلها؟ (اختياري)|Wie gaf het door? (optioneel)
Photo (facultatif)|صورة (اختياري)|Foto (optioneel)
Toute la famille invitée verra cette photo : évite d'y montrer des enfants.|سترى كل العائلة المدعوة هذه الصورة: تجنب إظهار الأطفال فيها.|De hele uitgenodigde familie ziet deze foto: laat er liever geen kinderen op zien.
Photo prête.|الصورة جاهزة.|Foto klaar.
Nouvelle recette ou tradition :|وصفة جديدة أو تقليد جديد:|Nieuw recept of nieuwe traditie:
Recette ou tradition supprimée :|وصفة أو تقليد محذوف:|Recept of traditie verwijderd:
Voir en entier|عرض كامل|Volledig bekijken
Saisie rapide|إدخال سريع|Snel invullen
Complète les noms et les dates à la chaîne, famille par famille.|أكمل الأسماء والتواريخ تباعا، عائلة بعد عائلة.|Vul namen en datums achter elkaar aan, gezin per gezin.
C'était la dernière famille. Merci !|كانت هذه آخر عائلة. شكرا!|Dat was het laatste gezin. Bedankt!
Rien à compléter pour l'instant.|لا شيء لإكماله حاليا.|Niets aan te vullen op dit moment.
Naissance : l'année suffit (1977), ou la date entière (20/06/1977). Laisse vide si tu ne sais pas.|الميلاد: السنة تكفي (1977) أو التاريخ الكامل (20/06/1977). اتركه فارغا إن لم تعرف.|Geboorte: het jaar is genoeg (1977), of de volledige datum (20/06/1977). Laat leeg als je het niet weet.
Nom du père pour tous :|اسم الأب للجميع:|Naam van de vader voor iedereen:
Enregistrer et suivant|حفظ والتالي|Opslaan en volgende
Passer|تخطٍّ|Overslaan
Précédent|السابق|Vorige
Voir dans l'arbre|عرض في الشجرة|Bekijken in de stamboom
Date non reconnue : écris 1977 ou 20/06/1977|تاريخ غير مفهوم: اكتب 1977 أو 20/06/1977|Datum niet herkend: schrijf 1977 of 20/06/1977
Enregistré|تم الحفظ|Opgeslagen
Demander à la famille|سؤال العائلة|Vraag het de familie
Que veux-tu demander ?|ماذا تريد أن تسأل؟|Wat wil je vragen?
Date de naissance|تاريخ الميلاد|Geboortedatum
Message, que tu peux modifier|الرسالة، ويمكنك تعديلها|Bericht, dat je kunt aanpassen
La personne peut te répondre sur WhatsApp, ou compléter la fiche elle-même si elle a un accès.|يمكن للشخص أن يرد على واتساب، أو أن يكمل البطاقة بنفسه إن كان له رابط دخول.|De persoon kan antwoorden via WhatsApp, of de kaart zelf aanvullen als die toegang heeft.
Questions guidées|أسئلة موجَّهة|Begeleide vragen
Bienvenue|مرحبا|Welkom
Bonjour|السلام عليكم|Hallo
Quelques petites questions pour compléter l'arbre. Une minute, et tu peux passer celles que tu veux.|بعض الأسئلة الصغيرة لإكمال الشجرة. دقيقة واحدة، ويمكنك تخطي ما تشاء.|Een paar korte vragen om de stamboom aan te vullen. Eén minuut, en je mag vragen overslaan.
Tes réponses sont vérifiées avant d'être publiées.|تُراجع إجاباتك قبل نشرها.|Je antwoorden worden gecontroleerd voordat ze verschijnen.
Plus tard|لاحقا|Later
Ta date de naissance ?|تاريخ ميلادك؟|Je geboortedatum?
Année ou date entière (1950 ou 12/05/1950)|السنة أو التاريخ الكامل (1950 أو 12/05/1950)|Jaar of volledige datum (1950 of 12/05/1950)
Où es-tu né(e) ?|أين وُلدت؟|Waar ben je geboren?
Ville, pays|المدينة، البلد|Stad, land
L'année de naissance de ta mère ?|سنة ميلاد والدتك؟|Het geboortejaar van je moeder?
L'année de naissance de ton père ?|سنة ميلاد والدك؟|Het geboortejaar van je vader?
L'année de naissance de ton parent ?|سنة ميلاد والدك أو والدتك؟|Het geboortejaar van je ouder?
Tes enfants|أبناؤك|Je kinderen
Déjà notés :|المسجَّلون:|Al genoteerd:
Aucun enfant noté pour l'instant.|لا يوجد أبناء مسجَّلون حتى الآن.|Nog geen kinderen genoteerd.
S'il en manque un, ajoute-le ici. Sinon, passe à la suite.|إن كان أحدهم ناقصا فأضفه هنا، وإلا فتابع.|Ontbreekt er een, voeg die hier toe. Ga anders verder.
Avec|مع|Met
Ajouter cet enfant|إضافة هذا الابن|Dit kind toevoegen
Envoi…|جارٍ الإرسال…|Versturen…
L'envoi n'est pas terminé. Tes réponses sont encore là.|لم يكتمل الإرسال. ما زالت إجاباتك محفوظة هنا.|Het versturen is niet klaar. Je antwoorden staan er nog.
Merci ! Tes réponses sont enregistrées.|شكرا! حُفظت إجاباتك.|Bedankt! Je antwoorden zijn opgeslagen.
C'est tout, merci !|هذا كل شيء، شكرا!|Dat was alles, bedankt!
Elles apparaîtront dans l'arbre après validation.|ستظهر في الشجرة بعد المصادقة.|Ze verschijnen in de stamboom na goedkeuring.
Tu peux aussi ajouter ta photo, écrire un souvenir ou corriger une fiche en la touchant.|يمكنك أيضا إضافة صورتك أو كتابة ذكرى أو تصحيح بطاقة بالضغط عليها.|Je kunt ook je foto toevoegen, een herinnering schrijven of een kaart verbeteren door erop te tikken.
Ajouter ma photo|إضافة صورتي|Mijn foto toevoegen
Voir l'arbre|عرض الشجرة|Stamboom bekijken
Souhaiter par WhatsApp|تهنئة عبر واتساب|Feliciteren via WhatsApp
Activées sur cet appareil.|مفعّلة على هذا الجهاز.|Aan op dit apparaat.
Anniversaires, le matin|أعياد الميلاد، صباحا|Verjaardagen, 's ochtends
Jamais|أبدا|Nooit
Sois prévenu sur cet appareil : modifications à valider, et anniversaires le matin.|احصل على إشعارات على هذا الجهاز: تعديلات للمصادقة، وأعياد الميلاد صباحا.|Krijg bericht op dit apparaat: goed te keuren wijzigingen, en verjaardagen 's ochtends.
Sois prévenu sur cet appareil le matin des anniversaires.|احصل على إشعار على هذا الجهاز صباح أعياد الميلاد.|Krijg 's ochtends op dit apparaat bericht bij verjaardagen.
Recommencer|البدء من جديد|Opnieuw beginnen
Famille|العائلة|Gezin
Liste|قائمة|Lijst
Ensemble|نظرة عامة|Overzicht
Affichage|طريقة العرض|Weergave
Voir sa famille|عرض عائلته(ا)|Gezin bekijken
Parents non notés|الوالدان غير مسجَّلين|Ouders niet genoteerd
Aucun enfant noté|لا أبناء مسجَّلون|Geen kinderen genoteerd
1 enfant|ابن واحد|1 kind
Ouvrir|فتح|Openen
Tout ouvrir|فتح الكل|Alles openen
Tout fermer|إغلاق الكل|Alles sluiten
Autour de|حول|Rond
Famille élargie|العائلة الموسعة|Uitgebreide familie
Arrière-grands-parents|أجداد الوالدين|Overgrootouders
Grands-parents et leur génération|الأجداد وجيلهم|Grootouders en hun generatie
Parents, oncles et tantes|الوالدان والأعمام والأخوال|Ouders, ooms en tantes
Même génération|الجيل نفسه|Zelfde generatie
Enfants, neveux et nièces|الأبناء وأبناء الإخوة|Kinderen, neven en nichten
Petits-enfants|الأحفاد|Kleinkinderen
Explorer|استكشاف|Verkennen
Vie de famille|حياة العائلة|Familieleven
Gérer|إدارة|Beheren
Nouvelles réponses|ردود جديدة|Nieuwe antwoorden
(déjà à jour)|(محدّث من قبل)|(al bijgewerkt)
Tu as une réponse à tes corrections : regarde dans Corrections|هناك رد على تصحيحاتك: انظر في التصحيحات|Je hebt een antwoord op je wijzigingen: kijk bij Correcties
Tes corrections sont publiées. Merci !|نُشرت تصحيحاتك. شكرا!|Je wijzigingen zijn gepubliceerd. Bedankt!
Sois prévenu sur cet appareil quand tes corrections sont publiées, et le matin des anniversaires.|احصل على إشعار على هذا الجهاز عند نشر تصحيحاتك، وصباح أعياد الميلاد.|Krijg op dit apparaat bericht als je wijzigingen gepubliceerd zijn, en 's ochtends bij verjaardagen.
Être prévenu de la réponse|إشعاري بالرد|Bericht krijgen bij antwoord
première année|السنة الأولى|eerste jaar`;
const DICO=new Map();if(LG==="ar"||LG==="nl")for(const l of TEXTES.split("\n")){const e=l.split("|");if(e.length!==3)console.warn("Traduction",l);DICO.set(e[0],e[LG==="ar"?1:2])}
const AR=LG==="ar",tr2=(a,n)=>AR?a:n;
const LIENS={"parents":["والدا","ouders van"],"grands-parents":["أجداد","grootouders van"],"oncles et tantes":["أعمام وأخوال","ooms en tantes van"],"frères et sœurs":["إخوة","broers en zussen van"],"demi-frères et sœurs":["إخوة غير أشقاء لـ","halfbroers en -zussen van"],"enfants":["أبناء","kinderen van"],"petits-enfants":["أحفاد","kleinkinderen van"],"neveux et nièces":["أبناء إخوة","neven en nichten van"],"cousins":["أبناء أعمام وأخوال","neven en nichten van"],"fils":["ابن","zoon van"],"fille":["ابنة","dochter van"],"enfant":["ابن أو ابنة","kind van"],"Père":["أب","Vader van"],"Mère":["أم","Moeder van"],"Conjoint(e)":["زوج(ة)","Partner van"],"Enfant":["ابن أو ابنة","Kind van"],"Frère ou sœur":["أخ أو أخت","Broer of zus van"],"Photos":["صور","Foto's van"],"Nouvelle photo":["صورة جديدة لـ","Nieuwe foto van"],"Ajouter à la famille":["إضافة إلى عائلة","Toevoegen aan de familie van"],"Descendants":["ذرية","Nakomelingen van"],"Liens":["روابط","Verbanden van"]};
const et=s=>s.replace(/ et /g,tr2(" و"," en "));
const MOTIFS=[
  [/^Famille (\d+) sur (\d+)$/,(_,a,b)=>tr2("العائلة "+a+" من "+b,"Gezin "+a+" van "+b)],
  [/^Lien avec toi : (.+)$/,(_,a)=>tr2("صلته بك: ","Verwantschap met jou: ")+T(a)],
  [/^(née|né|naissance) (le |en )?(.+)$/,(_,g,l,d)=>AR?(g==="née"?"وُلدت ":g==="né"?"وُلد ":"الميلاد ")+(g==="naissance"?"":l==="le "?"يوم ":"سنة ").replace("سنة ",/^\d{4}$/.test(d)?"سنة ":"في ")+d:"geboren "+(l==="le "?"op ":l?"in ":"")+d],
  [/^(.+?) (?:de |d')(.+)$/,(m,a,b)=>LIENS[a]?LIENS[a][AR?0:1]+" "+et(b):null],
  [/^ex-(.+)$/,(_,a)=>tr2("سابقا: ","ex-")+T(a)],[/^demi-(.+)$/,(_,a)=>AR?T(a)+" غير شقيق":"half"+T(a)],
  [/^((?:arrière-)+)(.+)$/,(_,a,b)=>{const n=a.length/8;return AR?T(b)+" (الجيل +"+n+")":"over".repeat(n)+T(b)}],
  [/^(.+) par alliance$/,(_,a)=>T(a)+tr2(" (بالمصاهرة)"," (aangetrouwd)")],[/^(.+) éloignée?$/,(_,a)=>T(a)+tr2(" بعيد"," (ver)")],
  [/^(ex-)?conjointe? (?:de |d')(.+) \((.+)\)$/,(_,x,a,b)=>tr2((x?"زوج سابق لـ":"زوج(ة) ")+a,(x?"ex-":"")+"partner van "+a)+" ("+T(b)+")"],
  [/^(\d+) fiches?$/,(_,n)=>n+tr2(" بطاقة"," kaarten")],[/^(\d+) branches? en plus$/,(_,n)=>n+tr2(" فروع إضافية"," extra takken")],[/^Voit (\d+) fiches$/,(_,n)=>tr2("يرى "+n+" بطاقة","Ziet "+n+" kaarten")],[/^peut en corriger (\d+)$/,(_,n)=>tr2("يمكنه تصحيح "+n,"kan er "+n+" verbeteren")],[/^dates et photos cachées : (\d+) enfants$/,(_,n)=>tr2("تواريخ وصور مخفية: "+n+" أطفال","data en foto's verborgen: "+n+" kinderen")],[/^≈ (\d+) ans?$/,(_,n)=>"≈ "+n+tr2(" سنة"," jaar")],[/^Arbre de (.+)$/,(_,a)=>tr2("شجرة ","Stamboom van ")+a],[/^à (\d+) ans$/,(_,n)=>tr2("في سن "+n,"op "+n+" jaar")],[/^vers (\d+) ans?$/,(_,n)=>tr2("حوالي "+n+" سنة","rond "+n+" jaar")],[/^à (\d+) mois$/,(_,n)=>tr2("في عمر "+n+" شهرا","op "+n+" maanden")],[/^(\d+) ans$/,(_,n)=>tr2(n+" سنة",n+" jaar")],
  [/^(.+), dans (\d+) jours$/,(_,a,n)=>a+tr2("، بعد "+n+" يوما",", over "+n+" dagen")],
  [/^Par (.+), le (.+)$/,(_,a,b)=>tr2("من ","Door ")+a+tr2("، في ",", op ")+b],[/^(.+), le (\d.+)$/,(_,a,b)=>a+tr2("، في ",", op ")+b],
  [/^(\d+) personnes dans l'arbre\.$/,(_,n)=>tr2(n+" شخصا في الشجرة.",n+" personen in de stamboom.")],[/^(\d+) résultats?(, 60 affichés : précise le nom)?$/,(_,n,p)=>tr2(n+" نتيجة",n+" resultaten")+(p?tr2("، تظهر 60: دقّق الاسم",", 60 getoond: verfijn de naam"):"")],
  [/^(\d+) fiches?(, 150 affichées)?$/,(_,n)=>tr2(n+" بطاقة",n+" kaarten")],[/^Manque : (.+)$/,(_,l)=>tr2("ينقص: ","Ontbreekt: ")+l.split(", ").map(T).join(tr2("، ",", "))],
  [/^Branche (.+)$/,(_,a)=>tr2("فرع ","Tak ")+a],[/^Famille (.+)$/,(_,a)=>tr2("عائلة ","Familie ")+a],[/^\+ (\d+) autres$/,(_,n)=>tr2("+ "+n+" أخرى","+ "+n+" andere")],[/^Photos \((\d+)\)$/,(_,n)=>T("Photos")+" ("+n+")"],
  [/^Union avec (.*)$/,(_,a)=>tr2("الزواج مع ","Relatie met ")+a],[/^(\d+) lieux ne sont pas encore sur la carte\.$/,(_,n)=>tr2(n+" أماكن ليست على الخريطة بعد.",n+" plaatsen staan nog niet op de kaart.")],[/^Enregistre la voix de (.+), ou un souvenir sur cette personne\. 10 minutes au plus\.$/,(_,a)=>tr2("سجّل صوت "+a+" أو ذكرى عن هذا الشخص. 10 دقائق على الأكثر.","Neem de stem van "+a+" op, of een herinnering aan deze persoon. Maximaal 10 minuten.")],[/^avec (.+)$/,(_,a)=>tr2("مع ","met ")+a],[/^Sera aussi parent de : (.+)$/,(_,a)=>tr2("سيكون أيضا والد: ","Wordt ook ouder van: ")+a],[/^Une anecdote sur (.+)$/,(_,a)=>tr2("ذكرى عن ","Een anekdote over ")+a],[/^(.+) : avant \/ après$/,(_,a)=>a+": "+T("Avant / après")],
  [/^Détacher (.+)$/,(_,a)=>tr2("فصل ","")+a+tr2(""," losmaken")],[/^Lien : (.+) de$/,(_,a)=>tr2("الرابط: ","Verband: ")+T(a)+tr2(" لـ"," van")],[/^relié\(e\) comme (.+) de$/,(_,a)=>tr2("مرتبط(ة) بصفة ","gekoppeld als ")+T(a)+tr2(" لـ"," van")],[/^et (.+)$/,(_,a)=>tr2("و","en ")+a],
  [/^Nouvelle photo : (.+)$/,(_,a)=>T("Nouvelle photo")+": "+a],[/^fusionnée avec (.+)$/,(_,a)=>tr2("دُمجت مع ","samengevoegd met ")+a],[/^(.+) \(× (\d+)\)$/,(_,a,n)=>T(a)+" (× "+n+")"],
  [/^Espace utilisé : (\d+) Mo sur 500\.$/,(_,n)=>tr2("المساحة المستعملة: "+n+" من 500 ميغابايت.","Gebruikte ruimte: "+n+" van 500 MB.")],
  [/^(\d+) photos d'origine trouvées\.$/,(_,n)=>tr2("عُثر على "+n+" صورة أصلية.",n+" originele foto's gevonden.")],[/^(\d+) photos dans le dossier\.$/,(_,n)=>tr2(n+" صورة في المجلد.",n+" foto's in de map.")],[/^Fichier lu : (\d+) personnes avec photo\.$/,(_,n)=>tr2("تمت قراءة الملف: "+n+" شخصا لهم صورة.","Bestand gelezen: "+n+" personen met foto.")],
  [/^(Photo |Souvenir audio |)(\d+) sur (\d+)…( Garde cette page ouverte\.)?$/,(_,k,a,b,g)=>(k?T(k.trim())+" ":"")+a+tr2(" من "," van ")+b+"…"+(g?tr2(" أبقِ هذه الصفحة مفتوحة."," Laat deze pagina open."):"")],
  [/^(\d+) nouvelles photos principales, (\d+) à passer en haute définition, (\d+) photos secondaires pour les albums(?:, (\d+) personnes sans photo trouvée)?\.$/,(_,a,b,c,d)=>tr2(`${a} صورة رئيسية جديدة، ${b} للتحويل إلى دقة عالية، ${c} صورة إضافية للألبومات${d?`، ${d} شخصا دون صورة`:""}.`,`${a} nieuwe hoofdfoto's, ${b} om te verbeteren naar hoge resolutie, ${c} extra foto's voor de albums${d?`, ${d} personen zonder gevonden foto`:""}.`)],
  [/^Terminé : (\d+) photos envoyées(?:, (\d+) laissées telles quelles \(déjà là ou choisies par toi\))?\.(?: (\d+) en erreur\.)?(.*)$/,(_,a,b,c,z)=>tr2(`انتهى: أُرسلت ${a} صورة${b?`، وتُركت ${b} كما هي`:""}.${c?` ${c} بها خطأ.`:""}`,`Klaar: ${a} foto's verstuurd${b?`, ${b} ongewijzigd gelaten`:""}.${c?` ${c} met fouten.`:""}`)+(z?" "+T(z.trim()):"")],
  [/^Terminé : (\d+) photos(?: et (\d+) souvenirs audio)?(?:, dont (\d+) d'origine)?(?:, (\d+) en erreur)?\.$/,(_,a,b,c,d)=>tr2(`انتهى: ${a} صورة${b?` و${b} تسجيلا صوتيا`:""}${c?`، منها ${c} أصلية`:""}${d?`، و${d} بها خطأ`:""}.`,`Klaar: ${a} foto's${b?` en ${b} geluidsopnamen`:""}${c?`, waarvan ${c} origineel`:""}${d?`, ${d} met fouten`:""}.`)],
  [/^(\d+)(?:er|re|e) sur (\d+)$/,(_,a,b)=>tr2(a+" من "+b,a+"e van "+b)],
  [/^Confirmer pour (\d+) enfants :$/,(_,n)=>tr2("تأكيد لعدد الأبناء "+n+":","Bevestigen voor "+n+" kinderen:")],
  [/^Inviter (.+)$/,(_,a)=>tr2("دعوة ","")+a+tr2(""," uitnodigen")],[/^(\d+) à valider$/,(_,n)=>tr2(n+" للمصادقة",n+" goed te keuren")],[/^(\d+) publiées, (\d+) à vérifier une par une$/,(_,a,b)=>tr2("نُشر "+a+"، و"+b+" للمراجعة واحدا واحدا",a+" gepubliceerd, "+b+" één voor één na te kijken")],
  [/^Créer (\d+) liens$/,(_,n)=>tr2("إنشاء "+n+" روابط",n+" links maken")],
  [/^(\d+) naissances?$/,(_,n)=>tr2(n+" ولادات",n+" geboorten")],[/^(\d+) décès$/,(_,n)=>tr2(n+" وفيات",n+" overlijdens")],[/^(\d+) enfants$/,(_,n)=>tr2(n+" أبناء",n+" kinderen")],
  [/^Génération \+?(-?\d+)$/,(_,n)=>tr2("الجيل "+n,"Generatie "+n)],
  [/^(\d+) personnes dans l'arbre$/,(_,n)=>tr2(n+" شخصا في الشجرة",n+" personen in de stamboom")],
  [/^p\. (\d+)$/,(_,n)=>tr2("ص "+n,"p. "+n)],[/^Génération (\d+)$/,(_,n)=>tr2("الجيل "+n,"Generatie "+n)],[/^(\d+) foyers$/,(_,n)=>tr2(n+" أسرة",n+" gezinnen")],[/^(\d+) personnes$/,(_,n)=>tr2(n+" شخصا",n+" personen")],[/^Livre prêt : (\d+) pages$/,(_,n)=>tr2("الكتاب جاهز: "+n+" صفحة","Boek klaar: "+n+" pagina's")],[/^Mise en pages (.+)$/,(_,n)=>tr2("ترتيب الصفحات ","Opmaak ")+n],[/^(Photos des albums|Photos|Anecdotes) (\d.*)$/,(_,a,n)=>T(a)+" "+n],[/^(\d+) sur 2000$/,(_,n)=>tr2(n+" من 2000",n+" van 2000")],[/^Optimisée : (.+)$/,(_,a)=>tr2("بعد التحسين: ","Geoptimaliseerd: ")+a],[/^(Naissance|Décès) \(noté « (.+) »\)$/,(_,a,b)=>T(a)+" («"+b+"»)"],[/^fusionnée avec (.+)$/,(_,a)=>tr2("مدمجة مع ","samengevoegd met ")+a],[/^Dernière visite le (.+)$/,(_,a)=>tr2("آخر زيارة ","Laatste bezoek ")+a],
  [/^(Prénom|Prénom en arabe|Métier|Ville actuelle|Nom|Sexe|Naissance|Lieu de naissance|Pays de naissance|Situation|Ben \/ Bent|Décédé\(e\)|Décès|Lieu du décès) :$/,(_,a)=>T(a)+":"],[/^Nouvelle personne :$/,()=>tr2("شخص جديد:","Nieuwe persoon:")],
  [/^Voir les parents (?:de |d')(.+)$/,(_,a)=>tr2("عرض والدي ","Toon ouders van ")+a],[/^Ouvrir : (\d+) enfants?$/,(_,n)=>tr2("فتح: "+n+" أبناء","Openen: "+n+" kinderen")],[/^Afficher (.+), masqué\(e\)$/,(_,a)=>tr2("عرض ","Toon ")+a],[/^(\d+) en attente$/,(_,n)=>tr2(n+" في الانتظار",n+" in afwachting")],
  [/^([^\/]+)\/([^\/ ]+)$/,(_,a,b)=>{const x=T(a),y=T(b);return x===a||y===b?null:x+" / "+y}],
  [/^(.+?) (?:de |d')(.+)$/,(_,a,b)=>{const t=T(a);return t===a?null:t+tr2(" لـ"," van ")+b}]
];
function T(s){
  if(!DICO.size||!s)return s;const t=s.trim();if(!t)return s;const av=s.slice(0,s.indexOf(t)),ap=s.slice(av.length+t.length);
  let r=DICO.get(t);
  if(r===undefined&&t.includes(" · "))r=t.split(" · ").map(x=>T(x)).join(" · ");
  if(r===undefined)for(const[m,f]of MOTIFS){const k=m.exec(t);if(k){const v=f(...k);if(v!=null){r=v;break}}}
  return r===undefined?s:av+r+ap;
}
if(DICO.size){
  const ATT=["placeholder","aria-label","title"],noeud=n=>{
    if(n.nodeType===3){if(n.parentElement?.closest(".tx,script,style,textarea"))return;const v=T(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
    if(n.nodeType!==1||n.matches(".tx,script,style"))return;
    for(const a of ATT)if(n.hasAttribute(a)){const o=n.getAttribute(a),v=T(o);if(v!==o)n.setAttribute(a,v)}
    for(const c of n.childNodes)noeud(c)};
  new MutationObserver(l=>{for(const m of l)if(m.type==="childList")m.addedNodes.forEach(noeud);else noeud(m.target)}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT});
  noeud(document.body);globalThis.traduire=noeud;
}else globalThis.traduire=()=>{};
