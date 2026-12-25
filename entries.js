/* Wortpaar: the vocabulary file.
   To add an entry, copy one block { ... }, paste it before the last line, and change the text.

   id       never change it once you have learned the entry (your progress is stored under it)
   phrase   the "|" separates the first part from the verb
   use      optional: preposition and case
   wrong    three verbs that are NOT possible here
   In each German sentence, mark the noun with [ ] and the verb form with { }, one word each.
   New entries are learned in the order of this file. */
window.ENTRIES = [

/* ---------- B1+ ---------- */
{ id:"entscheidung-treffen", level:"B1+", phrase:"eine Entscheidung | treffen",
  en:"to make a decision", da:"yakhod 9arar", wrong:["machen","nehmen","geben"],
  academic:{ de:"Der Vorstand hat nach langer Diskussion eine [Entscheidung] {getroffen}.", en:"The board made a decision after a long discussion.", da:"Lmajlis khda 9arar men be3d ni9ach twil." },
  everyday:{ de:"Ich muss bis Freitag eine [Entscheidung] {treffen}.", en:"I have to make a decision by Friday.", da:"Khassni nakhod 9arar 9bel nhar jjem3a." } },

{ id:"rolle-spielen", level:"B1+", phrase:"eine Rolle | spielen",
  en:"to play a role, to matter", da:"yl3eb dawr", wrong:["machen","nehmen","tragen"],
  academic:{ de:"Die Motivation {spielt} beim Lernen eine wichtige [Rolle].", en:"Motivation plays an important role in learning.", da:"Tta7fiz kayl3eb dawr mohim f tta3allom." },
  everyday:{ de:"Geld {spielt} für mich keine große [Rolle].", en:"Money doesn't matter much to me.", da:"Lflous ma 3endhomch ahamiya kbira 3endi." } },

{ id:"frage-stellen", level:"B1+", phrase:"eine Frage | stellen",
  en:"to ask a question", da:"yterre7 so2al", wrong:["machen","geben","legen"],
  academic:{ de:"In der Einleitung wird die zentrale [Frage] der Arbeit {gestellt}.", en:"The central question of the paper is posed in the introduction.", da:"F lmo9addima kayttre7 sso2al ra2issi dyal lba7t." },
  everyday:{ de:"Darf ich dir eine persönliche [Frage] {stellen}?", en:"May I ask you a personal question?", da:"Wach n9der nsewlek wa7ed sso2al chakhsi?" } },

{ id:"termin-vereinbaren", level:"B1+", phrase:"einen Termin | vereinbaren",
  en:"to arrange an appointment", da:"yakhod rendez-vous", wrong:["treffen","stellen","nehmen"],
  academic:{ de:"Für ein Beratungsgespräch sollte man frühzeitig einen [Termin] {vereinbaren}.", en:"For a consultation, one should arrange an appointment early.", da:"Ila bghiti chi istichara, khassek takhod rendez-vous bekri." },
  everyday:{ de:"Ich habe beim Zahnarzt einen [Termin] {vereinbart}.", en:"I've made an appointment at the dentist's.", da:"Khdit rendez-vous 3end tbib dyal snan." } },

{ id:"muehe-geben", level:"B1+", phrase:"sich Mühe | geben",
  en:"to make an effort", da:"ydir mejhoud", wrong:["nehmen","stellen","bringen"],
  academic:{ de:"Die Studierenden haben sich bei der Präsentation große [Mühe] {gegeben}.", en:"The students made a great effort with the presentation.", da:"Ttalaba daro mejhoud kbir f l'exposé." },
  everyday:{ de:"{Gib} dir ein bisschen [Mühe], dann schaffst du das!", en:"Make a bit of an effort and you'll manage it!", da:"Dir chwiya dyal lmejhoud w ghadi tnje7!" } },

{ id:"ruecksicht-nehmen", level:"B1+", phrase:"Rücksicht | nehmen", use:"auf + Akkusativ",
  en:"to be considerate, to take into consideration", da:"yra3i", wrong:["geben","machen","stellen"],
  academic:{ de:"Die Planung muss auf die Bedürfnisse der Anwohner [Rücksicht] {nehmen}.", en:"The planning must take the residents' needs into consideration.", da:"Ttakhtit khasso yra3i l7ajat dyal ssokkan." },
  everyday:{ de:"Bitte {nehmt} nachts [Rücksicht] auf die Nachbarn!", en:"Please be considerate of the neighbours at night!", da:"3afakom ra3iw jjiran f llil!" } },

{ id:"kontakt-aufnehmen", level:"B1+", phrase:"Kontakt | aufnehmen", use:"mit + Dativ",
  en:"to get in touch", da:"ytwasel m3a", wrong:["machen","anfangen","aufstellen"],
  academic:{ de:"Interessierte können per E-Mail [Kontakt] mit dem Institut {aufnehmen}.", en:"Anyone interested can contact the institute by email.", da:"Lmohtammin y9edro ytwaslo m3a lma3had b l'email." },
  everyday:{ de:"Ich habe mit der Vermieterin [Kontakt] {aufgenommen}.", en:"I've got in touch with the landlady.", da:"Twaselt m3a moulat ddar." } },

{ id:"pruefung-bestehen", level:"B1+", phrase:"eine Prüfung | bestehen",
  en:"to pass an exam", da:"ynje7 f l'imti7an", wrong:["passieren","gewinnen","erhalten"],
  academic:{ de:"Wer die [Prüfung] {besteht}, erhält ein Zertifikat.", en:"Whoever passes the exam receives a certificate.", da:"Lli nje7 f l'imti7an kayakhod chahada." },
  everyday:{ de:"Ich habe endlich die [Prüfung] {bestanden}!", en:"I've finally passed the exam!", da:"Akhiran nje7t f l'imti7an!" } },

{ id:"sorgen-machen", level:"B1+", phrase:"sich Sorgen | machen", use:"um + Akkusativ",
  en:"to worry", da:"yt9elle9", wrong:["nehmen","geben","stellen"],
  academic:{ de:"Viele Eltern {machen} sich [Sorgen] um die Zukunft ihrer Kinder.", en:"Many parents worry about their children's future.", da:"Bzaf dyal lwalidin kayt9ell9o 3la lmosta9bal dyal wladhom." },
  everyday:{ de:"{Mach} dir keine [Sorgen], alles wird gut.", en:"Don't worry, everything will be fine.", da:"Ma tt9elle9ch, kolchi ghadi ykoun mezyan." } },

{ id:"loesung-finden", level:"B1+", phrase:"eine Lösung | finden", use:"für + Akkusativ",
  en:"to find a solution", da:"yl9a 7ell", wrong:["treffen","machen","stellen"],
  academic:{ de:"Gemeinsam {fanden} die Beteiligten eine [Lösung] für das Problem.", en:"Together, the people involved found a solution to the problem.", da:"Lmocharikin l9aw 7ell l lmochkil m3a ba3diyathom." },
  everyday:{ de:"Keine Angst, wir {finden} schon eine [Lösung].", en:"Don't worry, we'll find a solution.", da:"Ma tkhafch, ghadi nl9aw chi 7ell." } },

{ id:"vorschlag-machen", level:"B1+", phrase:"einen Vorschlag | machen",
  en:"to make a suggestion", da:"y3ti i9tira7", wrong:["geben","stellen","treffen"],
  academic:{ de:"Die Arbeitsgruppe hat mehrere [Vorschläge] zur Verbesserung {gemacht}.", en:"The working group made several suggestions for improvement.", da:"Lmajmou3a dyal l3amal 3tat bzaf dyal l'i9tira7at bach yt7essen l7al." },
  everyday:{ de:"Darf ich einen [Vorschlag] {machen}?", en:"May I make a suggestion?", da:"Wach n9der n3ti wa7ed l'i9tira7?" } },

{ id:"bescheid-geben", level:"B1+", phrase:"jemandem Bescheid | geben",
  en:"to let someone know", da:"ykhebber chi wa7ed", wrong:["machen","nehmen","stellen"],
  academic:{ de:"Bitte {geben} Sie uns bis zum 15. Mai [Bescheid], ob Sie teilnehmen.", en:"Please let us know by 15 May whether you will attend.", da:"3afakom khebbrouna 9bel 15 may wach ghadi tcharko." },
  everyday:{ de:"{Gib} mir [Bescheid], wenn du zu Hause bist.", en:"Let me know when you're home.", da:"Khebberni mli tkoun f ddar." } },

{ id:"pause-einlegen", level:"B1+", phrase:"eine Pause | einlegen",
  en:"to take a break", da:"yakhod pause", wrong:["anlegen","hinlegen","auflegen"],
  academic:{ de:"Nach zwei Stunden konzentrierter Arbeit sollte man eine [Pause] {einlegen}.", en:"After two hours of focused work, one should take a break.", da:"Men be3d sa3tayn dyal lkhedma b tterkiz, khass lwa7ed yakhod pause." },
  everyday:{ de:"Ich bin müde, lass uns eine kurze [Pause] {einlegen}.", en:"I'm tired, let's take a short break.", da:"3yit, yallah nakhdo wa7ed lpause 9sira." } },

{ id:"erfahrungen-sammeln", level:"B1+", phrase:"Erfahrungen | sammeln",
  en:"to gain experience", da:"yakhod tajriba", wrong:["lernen","nehmen","treffen"],
  academic:{ de:"Im Praktikum konnten die Studierenden wichtige [Erfahrungen] {sammeln}.", en:"During the internship, the students were able to gain important experience.", da:"F stage, ttalaba 9edro yakhdo tajriba mohimma." },
  everyday:{ de:"Ich möchte im Ausland [Erfahrungen] {sammeln}.", en:"I'd like to gain experience abroad.", da:"Bghit nakhod tajriba f lkharij." } },

{ id:"zeit-verbringen", level:"B1+", phrase:"Zeit | verbringen", use:"mit + Dativ",
  en:"to spend time", da:"ydewwez lwe9t", wrong:["ausgeben","machen","passieren"],
  academic:{ de:"Jugendliche {verbringen} immer mehr [Zeit] vor dem Bildschirm.", en:"Young people are spending more and more time in front of the screen.", da:"Chabab kaydewwzo lwe9t kter w kter 9eddam ccha." },
  everyday:{ de:"Am Wochenende {verbringe} ich viel [Zeit] mit meiner Familie.", en:"At the weekend I spend a lot of time with my family.", da:"F lweekend kandewwez bzaf dyal lwe9t m3a l3a2ila dyali." } },

{ id:"meinung-vertreten", level:"B1+", phrase:"eine Meinung | vertreten",
  en:"to hold a view, to argue an opinion", da:"ydafe3 3la ra2y", wrong:["nehmen","machen","stehen"],
  academic:{ de:"Die Autorin {vertritt} die [Meinung], dass Bildung kostenlos sein sollte.", en:"The author takes the view that education should be free.", da:"Lkatiba katdafe3 3la rra2y belli tta3lim khasso ykoun fabor." },
  everyday:{ de:"Mein Bruder {vertritt} immer eine andere [Meinung] als ich.", en:"My brother always takes a different view from mine.", da:"Khoya dima kaydafe3 3la ra2y khor mkhalef l dyali." } },

{ id:"in-frage-kommen", level:"B1+", phrase:"in Frage | kommen",
  en:"to be an option", da:"ykoun momkin", wrong:["gehen","fallen","bleiben"],
  academic:{ de:"Für diese Stelle {kommen} nur Bewerber mit Berufserfahrung in [Frage].", en:"Only applicants with work experience are considered for this position.", da:"Had lkhedma ghir l nnas lli 3endhom tajriba mihaniya." },
  everyday:{ de:"Ein Umzug {kommt} für mich nicht in [Frage].", en:"Moving is out of the question for me.", da:"Rr7il ma momkinch b nnesba liya." } },

{ id:"verfuegung-stehen", level:"B1+", phrase:"zur Verfügung | stehen",
  en:"to be available", da:"ykoun mowaffar", wrong:["sein","haben","liegen"],
  academic:{ de:"Den Studierenden {stehen} in der Bibliothek 200 Arbeitsplätze zur [Verfügung].", en:"200 workspaces are available to students in the library.", da:"F lmaktaba kaynin 200 blassa dyal lkhedma l ttalaba." },
  everyday:{ de:"Das Auto {steht} uns am Wochenende zur [Verfügung].", en:"We can use the car at the weekend.", da:"Ttomobil ghadi tkoun 3endna f lweekend." } },

{ id:"weg-machen", level:"B1+", phrase:"sich auf den Weg | machen",
  en:"to set off", da:"ychedd tri9", wrong:["gehen","nehmen","geben"],
  academic:{ de:"Nach der Konferenz {machten} sich die Teilnehmenden auf den [Weg] zum Bahnhof.", en:"After the conference, the participants set off for the station.", da:"Men be3d lmo2tamar, lmocharikin cheddo tri9 l lagare." },
  everyday:{ de:"Es ist spät, ich {mache} mich jetzt auf den [Weg].", en:"It's late, I'm setting off now.", da:"Mcha l7al, daba ghadi nchedd tri9." } },

{ id:"geld-ausgeben", level:"B1+", phrase:"Geld | ausgeben", use:"für + Akkusativ",
  en:"to spend money", da:"ysref lflous", wrong:["verbringen","aufgeben","ausnehmen"],
  academic:{ de:"Viele Haushalte müssen mehr [Geld] für Energie {ausgeben}.", en:"Many households have to spend more money on energy.", da:"Bzaf dyal l3a2ilat khasshom yserfo flous kter 3la tta9a." },
  everyday:{ de:"Ich habe diesen Monat zu viel [Geld] {ausgegeben}.", en:"I've spent too much money this month.", da:"Sreft bzaf dyal lflous had chher." } },

{ id:"antrag-stellen", level:"B1+", phrase:"einen Antrag | stellen", use:"auf + Akkusativ",
  en:"to submit an application", da:"ydfe3 talab", wrong:["machen","geben","legen"],
  academic:{ de:"Der [Antrag] auf ein Stipendium muss schriftlich {gestellt} werden.", en:"The application for a scholarship must be submitted in writing.", da:"Ttalab dyal lmin7a khasso ytdfe3 b lketba." },
  everyday:{ de:"Hast du schon einen [Antrag] auf Wohngeld {gestellt}?", en:"Have you applied for housing benefit yet?", da:"Wach dfe3ti ttalab dyal lmosa3ada 3la lkra?" } },

{ id:"bescheid-wissen", level:"B1+", phrase:"Bescheid | wissen", use:"über + Akkusativ",
  en:"to know about something", da:"ykoun 3endo lkhbar", wrong:["kennen","können","haben"],
  academic:{ de:"Alle Mitarbeitenden müssen über die neuen Regeln [Bescheid] {wissen}.", en:"All employees must know about the new rules.", da:"Ga3 lkheddama khass ykoun 3endhom lkhbar b l9awanin jdad." },
  everyday:{ de:"Morgen komme ich später, nur damit du [Bescheid] {weißt}.", en:"I'm coming later tomorrow, just so you know.", da:"Ghedda ghadi nji m3ettel, ghir bach ykoun 3endek lkhbar." } },

{ id:"hilfe-leisten", level:"B1+", phrase:"Hilfe | leisten",
  en:"to provide help", da:"y9eddem mosa3ada", wrong:["machen","tun","nehmen"],
  academic:{ de:"Nach dem Erdbeben {leisteten} viele Organisationen schnelle [Hilfe].", en:"After the earthquake, many organisations provided rapid help.", da:"Men be3d zzelzal, bzaf dyal lmonaddamat 9eddmo mosa3ada b sor3a." },
  everyday:{ de:"Weißt du, wie man Erste [Hilfe] {leistet}?", en:"Do you know how to give first aid?", da:"Wach kat3ref kifach ddar l'is3afat l'awwaliya?" } },

{ id:"kurs-besuchen", level:"B1+", phrase:"einen Kurs | besuchen",
  en:"to attend a course", da:"y7der l cours", wrong:["gehen","sehen","treffen"],
  academic:{ de:"Im ersten Semester {besuchen} alle einen [Kurs] zum wissenschaftlichen Schreiben.", en:"In the first semester, everyone attends a course in academic writing.", da:"F ssemestre lewwel, kolchi kay7der l wa7ed lcours dyal lkitaba l3ilmiya." },
  everyday:{ de:"Ich {besuche} zweimal pro Woche einen [Kurs] an der Volkshochschule.", en:"I attend a course at the adult education centre twice a week.", da:"Kan7der l wa7ed lcours f lVolkshochschule jouj merrat f simana." } },

{ id:"vertrauen-aufbauen", level:"B1+", phrase:"Vertrauen | aufbauen", use:"zu + Dativ",
  en:"to build trust", da:"ybni tti9a", wrong:["anbauen","aufmachen","aufstellen"],
  academic:{ de:"Zwischen Lehrenden und Lernenden muss zuerst [Vertrauen] {aufgebaut} werden.", en:"Trust must first be built between teachers and learners.", da:"Lewwel khass ttbna tti9a bin l'asatida w lmota3allimin." },
  everyday:{ de:"Es dauert lange, nach einem Streit wieder [Vertrauen] {aufzubauen}.", en:"It takes a long time to rebuild trust after an argument.", da:"Khass bzaf dyal lwe9t bach terje3 tti9a men be3d chi mdabza." } },

{ id:"interesse-wecken", level:"B1+", phrase:"das Interesse | wecken", use:"an + Dativ",
  en:"to spark interest", da:"yjleb l'ihtimam", wrong:["machen","stellen","öffnen"],
  academic:{ de:"Der Vortrag hat das [Interesse] des Publikums {geweckt}.", en:"The talk sparked the audience's interest.", da:"L3ard jleb l'ihtimam dyal jjomhour." },
  everyday:{ de:"Der Film hat mein [Interesse] an Geschichte {geweckt}.", en:"The film sparked my interest in history.", da:"Lfilm khellani nhtemm b ttarikh." } },

{ id:"ausbildung-abschliessen", level:"B1+", phrase:"eine Ausbildung | abschließen",
  en:"to complete vocational training", da:"ykemmel ttakwin", wrong:["schließen","zumachen","aufhören"],
  academic:{ de:"Nur wer eine [Ausbildung] {abschließt}, darf diesen Beruf ausüben.", en:"Only those who complete the training may practise this profession.", da:"Ghir lli kemmel ttakwin 3endo l7e99 ydir had lmihna." },
  everyday:{ de:"Meine Schwester hat ihre [Ausbildung] zur Köchin {abgeschlossen}.", en:"My sister has completed her training as a cook.", da:"Khti kemmlat ttakwin dyalha f ttbikh." } },

{ id:"verantwortung-uebernehmen", level:"B1+", phrase:"Verantwortung | übernehmen", use:"für + Akkusativ",
  en:"to take responsibility", da:"yt7emmel lmas2ouliya", wrong:["machen","aufnehmen","überholen"],
  academic:{ de:"Unternehmen sollten mehr [Verantwortung] für die Umwelt {übernehmen}.", en:"Companies should take more responsibility for the environment.", da:"Ccharikat khasshom yt7emmlo lmas2ouliya kter 3la lbi2a." },
  everyday:{ de:"Du musst für deine Fehler [Verantwortung] {übernehmen}.", en:"You have to take responsibility for your mistakes.", da:"Khassek tt7emmel lmas2ouliya dyal l'akhta2 dyalek." } },

{ id:"laufenden-halten", level:"B1+", phrase:"jemanden auf dem Laufenden | halten",
  en:"to keep someone up to date", da:"ykhelli chi wa7ed 3la 3ilm b jjdid", wrong:["stehen","machen","lassen"],
  academic:{ de:"Das Institut {hält} seine Mitglieder per Newsletter auf dem [Laufenden].", en:"The institute keeps its members up to date by newsletter.", da:"Lma3had kaykhelli l'a3da2 dyalo 3la 3ilm b jjdid b newsletter." },
  everyday:{ de:"{Halt} mich bitte auf dem [Laufenden]!", en:"Please keep me posted!", da:"3afak khellini 3la 3ilm b jjdid!" } },

{ id:"eindruck-machen", level:"B1+", phrase:"einen Eindruck | machen", use:"auf + Akkusativ",
  en:"to make an impression", da:"ykhelli intiba3", wrong:["tun","treffen","stellen"],
  academic:{ de:"Die Bewerberin hat einen sehr guten [Eindruck] {gemacht}.", en:"The applicant made a very good impression.", da:"Lmotarachchi7a khellat intiba3 mezyan bzaf." },
  everyday:{ de:"Dein neuer Freund {macht} einen netten [Eindruck].", en:"Your new friend seems nice.", da:"Sa7bek jjdid kayban drif." } },

/* ---------- B2 ---------- */
{ id:"anspruch-nehmen", level:"B2", phrase:"etwas in Anspruch | nehmen",
  en:"to make use of something; to take up (time)", da:"ystafed men; yakhod (lwe9t)", wrong:["machen","stellen","bringen"],
  academic:{ de:"Viele Studierende {nehmen} die psychologische Beratung in [Anspruch].", en:"Many students make use of the psychological counselling service.", da:"Bzaf dyal ttalaba kaystafdo men l'istichara nnafsiya." },
  everyday:{ de:"Das Training {nimmt} viel Zeit in [Anspruch].", en:"The training takes up a lot of time.", da:"Ttadrib kayakhod bzaf dyal lwe9t." } },

{ id:"verfuegung-stellen", level:"B2", phrase:"etwas zur Verfügung | stellen",
  en:"to provide something, to make something available", da:"ywaffer chi 7aja", wrong:["stehen","geben","setzen"],
  academic:{ de:"Die Universität {stellt} allen Forschenden die Daten kostenlos zur [Verfügung].", en:"The university makes the data available to all researchers free of charge.", da:"Jjami3a katwaffer lmo3tayat fabor l ga3 lba7itin." },
  everyday:{ de:"Meine Tante hat uns ihre Wohnung zur [Verfügung] {gestellt}.", en:"My aunt let us use her flat.", da:"Khalti khellat lina l'appartement dyalha." } },

{ id:"kritik-ueben", level:"B2", phrase:"Kritik | üben", use:"an + Dativ",
  en:"to criticise", da:"ynta9ed", wrong:["machen","geben","stellen"],
  academic:{ de:"Mehrere Fachleute {übten} scharfe [Kritik] an der Studie.", en:"Several experts sharply criticised the study.", da:"3adad men lkhobara2 nta9do ddirasa b 9sa7." },
  everyday:{ de:"Mein Chef {übt} ständig [Kritik] an meiner Arbeit.", en:"My boss constantly criticises my work.", da:"Chef dyali dima kaynta9ed lkhedma dyali." } },

{ id:"beitrag-leisten", level:"B2", phrase:"einen Beitrag | leisten", use:"zu + Dativ",
  en:"to make a contribution", da:"ysahem", wrong:["geben","machen","spielen"],
  academic:{ de:"Die Forschung {leistet} einen wichtigen [Beitrag] zum Klimaschutz.", en:"Research makes an important contribution to climate protection.", da:"Lba7t l3ilmi kaysahem b chekl mohim f 7imayat lmonakh." },
  everyday:{ de:"Jeder kann einen kleinen [Beitrag] {leisten}.", en:"Everyone can make a small contribution.", da:"Koll wa7ed y9der ysahem b chwiya." } },

{ id:"massnahmen-ergreifen", level:"B2", phrase:"Maßnahmen | ergreifen", use:"gegen + Akkusativ",
  en:"to take measures", da:"yakhod ijra2at", wrong:["machen","greifen","begreifen"],
  academic:{ de:"Die Regierung muss wirksame [Maßnahmen] gegen die Armut {ergreifen}.", en:"The government must take effective measures against poverty.", da:"L7okouma khassha takhod ijra2at fe33ala didd lfe9r." },
  everyday:{ de:"Wenn es weiter schimmelt, muss der Vermieter [Maßnahmen] {ergreifen}.", en:"If the mould keeps growing, the landlord has to take action.", da:"Ila b9at rrtouba, moul ddar khasso yakhod chi ijra2at." } },

{ id:"betracht-ziehen", level:"B2", phrase:"etwas in Betracht | ziehen",
  en:"to consider something", da:"yakhod chi 7aja b 3in l'i3tibar", wrong:["nehmen","stellen","bringen"],
  academic:{ de:"Bei der Analyse müssen verschiedene Faktoren in [Betracht] {gezogen} werden.", en:"Various factors must be considered in the analysis.", da:"F tta7lil khass nakhdo b 3in l'i3tibar bzaf dyal l3awamil." },
  everyday:{ de:"Wir {ziehen} einen Umzug nach Köln in [Betracht].", en:"We're considering moving to Cologne.", da:"Rana kanfekkro nr7lo l Köln." } },

{ id:"anforderungen-erfuellen", level:"B2", phrase:"die Anforderungen | erfüllen",
  en:"to meet the requirements", da:"ystawfi chchorout", wrong:["machen","füllen","ausfüllen"],
  academic:{ de:"Das Produkt {erfüllt} alle gesetzlichen [Anforderungen].", en:"The product meets all legal requirements.", da:"Lmentouj kaystawfi ga3 chchorout l9anouniya." },
  everyday:{ de:"Ich {erfülle} leider nicht alle [Anforderungen] für den Job.", en:"Unfortunately, I don't meet all the requirements for the job.", da:"L'asaf ma 3endich ga3 chchorout lli mtloubin f lkhedma." } },

{ id:"ausdruck-bringen", level:"B2", phrase:"etwas zum Ausdruck | bringen",
  en:"to express something", da:"y3ebber 3la chi 7aja", wrong:["machen","geben","stellen"],
  academic:{ de:"In ihrem Brief {bringt} die Autorin ihre Enttäuschung zum [Ausdruck].", en:"In her letter, the author expresses her disappointment.", da:"F rrisala dyalha, lkatiba kat3ebber 3la khaybat l'amal dyalha." },
  everyday:{ de:"Mit den Blumen wollte ich meinen Dank zum [Ausdruck] {bringen}.", en:"I wanted to express my thanks with the flowers.", da:"B lward bghit n3ebber 3la chchokr dyali." } },

{ id:"einfluss-ausueben", level:"B2", phrase:"Einfluss | ausüben", use:"auf + Akkusativ",
  en:"to exert influence", da:"y2etter 3la", wrong:["machen","geben","ausführen"],
  academic:{ de:"Soziale Medien können großen [Einfluss] auf Wahlen {ausüben}.", en:"Social media can exert great influence on elections.", da:"Lmawa9i3 l'ijtima3iya t9der t2etter bzaf 3la l'intikhabat." },
  everyday:{ de:"Seine Freunde haben einen schlechten [Einfluss] auf ihn {ausgeübt}.", en:"His friends had a bad influence on him.", da:"S7abo kan 3endhom ta2tir khayb 3lih." } },

{ id:"schlussfolgerung-ziehen", level:"B2", phrase:"eine Schlussfolgerung | ziehen", use:"aus + Dativ",
  en:"to draw a conclusion", da:"ystantej", wrong:["machen","nehmen","bringen"],
  academic:{ de:"Aus den Ergebnissen lassen sich zwei [Schlussfolgerungen] {ziehen}.", en:"Two conclusions can be drawn from the results.", da:"Men nnata2ij n9edro nstantjo jouj dyal l7wayej." },
  everyday:{ de:"Du hast daraus die falsche [Schlussfolgerung] {gezogen}.", en:"You drew the wrong conclusion from that.", da:"Stantejti 7aja ghalta men hadchi." } },

{ id:"kauf-nehmen", level:"B2", phrase:"etwas in Kauf | nehmen",
  en:"to put up with something, to accept a downside", da:"y9bel chi 7aja w yseber 3liha", wrong:["geben","machen","stellen"],
  academic:{ de:"Viele Pendler {nehmen} lange Fahrzeiten in [Kauf], um günstiger zu wohnen.", en:"Many commuters accept long journeys in order to live more cheaply.", da:"Bzaf dyal nnas kay9eblo tri9 twila bach ysekno b rkhiss." },
  everyday:{ de:"Für diese Aussicht {nehme} ich die vielen Treppen in [Kauf].", en:"For this view, I put up with all the stairs.", da:"3la 9bel had lmender, kanseber 3la had ddrouj kamlin." } },

{ id:"kompromiss-eingehen", level:"B2", phrase:"einen Kompromiss | eingehen",
  en:"to make a compromise", da:"ydir 7ell wasat", wrong:["angehen","hingehen","eintreten"],
  academic:{ de:"In den Verhandlungen mussten beide Seiten einen [Kompromiss] {eingehen}.", en:"In the negotiations, both sides had to compromise.", da:"F lmofawadat, b jouj dyal l'atraf kan khasshom ydiro 7ell wasat." },
  everyday:{ de:"In einer Beziehung muss man manchmal [Kompromisse] {eingehen}.", en:"In a relationship, you sometimes have to compromise.", da:"F l3ala9a, merra merra khass lwa7ed ytnazel chwiya." } },

{ id:"gedanken-machen", level:"B2", phrase:"sich Gedanken | machen", use:"über + Akkusativ",
  en:"to think about something, to reflect", da:"yfekker f chi 7aja", wrong:["denken","geben","nehmen"],
  academic:{ de:"Forschende {machen} sich [Gedanken] über die Folgen der Digitalisierung.", en:"Researchers are reflecting on the consequences of digitalisation.", da:"Lba7itin kayfekkro f l3awa9ib dyal rra9mana." },
  everyday:{ de:"Hast du dir schon [Gedanken] über deine Zukunft {gemacht}?", en:"Have you thought about your future yet?", da:"Wach fekkerti f lmosta9bal dyalek?" } },

{ id:"frist-einhalten", level:"B2", phrase:"eine Frist | einhalten",
  en:"to meet a deadline", da:"y7terem l'ajal", wrong:["anhalten","behalten","aufhalten"],
  academic:{ de:"Wer die [Frist] nicht {einhält}, wird vom Verfahren ausgeschlossen.", en:"Anyone who does not meet the deadline is excluded from the procedure.", da:"Lli ma 7teremch l'ajal kayt9sa men lmastara." },
  everyday:{ de:"Ich weiß nicht, ob ich die [Frist] {einhalten} kann.", en:"I don't know if I can meet the deadline.", da:"Ma 3reftch wach ghadi n9der n7terem l'ajal." } },

{ id:"bezug-nehmen", level:"B2", phrase:"Bezug | nehmen", use:"auf + Akkusativ",
  en:"to refer to", da:"ychir l", wrong:["machen","geben","stellen"],
  academic:{ de:"Der Autor {nimmt} in seinem Aufsatz [Bezug] auf mehrere Studien.", en:"In his essay, the author refers to several studies.", da:"Lkatib f lma9al dyalo kaychir l bzaf dyal ddirasat." },
  everyday:{ de:"Ich {nehme} [Bezug] auf unser Telefonat von gestern.", en:"I'm referring to our phone call yesterday.", da:"Kanhder 3la lmokalama dyalna dyal lbare7." } },

{ id:"sprache-bringen", level:"B2", phrase:"etwas zur Sprache | bringen",
  en:"to bring something up", da:"yjbed chi mawdou3", wrong:["nehmen","geben","stellen"],
  academic:{ de:"In der Sitzung wurde das Thema Überstunden zur [Sprache] {gebracht}.", en:"The topic of overtime was brought up at the meeting.", da:"F l'ijtima3 tjbed lmawdou3 dyal ssa3at l'idafiya." },
  everyday:{ de:"Wann willst du das Problem endlich zur [Sprache] {bringen}?", en:"When are you finally going to bring up the problem?", da:"Imta ghadi tjbed had lmochkil?" } },

{ id:"wert-legen", level:"B2", phrase:"Wert | legen", use:"auf + Akkusativ",
  en:"to attach importance to", da:"y3ti ahamiya l", wrong:["stellen","geben","setzen"],
  academic:{ de:"Die Schule {legt} großen [Wert] auf selbstständiges Lernen.", en:"The school attaches great importance to independent learning.", da:"Lmadrasa kat3ti ahamiya kbira l tta3allom ddati." },
  everyday:{ de:"Ich {lege} viel [Wert] auf Pünktlichkeit.", en:"Punctuality is very important to me.", da:"Kan3ti ahamiya kbira l l'indibat f lwe9t." } },

{ id:"herausforderung-stehen", level:"B2", phrase:"vor einer Herausforderung | stehen",
  en:"to face a challenge", da:"ykoun 9eddamo ta7addi", wrong:["gehen","kommen","liegen"],
  academic:{ de:"Das Gesundheitssystem {steht} vor großen [Herausforderungen].", en:"The health system faces major challenges.", da:"Nnidam ssi77i 9eddamo ta7addiyat kbar." },
  everyday:{ de:"Mit dem neuen Job {stehe} ich vor einer echten [Herausforderung].", en:"With the new job, I'm facing a real challenge.", da:"M3a lkhedma jjdida, 9eddami ta7addi 7a9i9i." } },

{ id:"fortschritte-machen", level:"B2", phrase:"Fortschritte | machen",
  en:"to make progress", da:"yt9eddem", wrong:["nehmen","geben","gehen"],
  academic:{ de:"Die Medizin hat in den letzten Jahrzehnten enorme [Fortschritte] {gemacht}.", en:"Medicine has made enormous progress in recent decades.", da:"Ttebb t9eddem bzaf f l3o9oud lekhra." },
  everyday:{ de:"Dein Deutsch {macht} echt [Fortschritte]!", en:"Your German is really improving!", da:"L'almaniya dyalek katt7essen b sse7!" } },

{ id:"gespraech-fuehren", level:"B2", phrase:"ein Gespräch | führen", use:"mit + Dativ",
  en:"to have a conversation", da:"ydir 7iwar", wrong:["machen","sprechen","geben"],
  academic:{ de:"Für die Studie wurden [Gespräche] mit zwanzig Lehrkräften {geführt}.", en:"For the study, conversations were held with twenty teachers.", da:"F had ddirasa daro 7iwarat m3a 3chrin oustad." },
  everyday:{ de:"Gestern habe ich ein langes [Gespräch] mit meiner Mutter {geführt}.", en:"Yesterday I had a long conversation with my mother.", da:"Lbare7 hdert bzaf m3a mmi." } },

{ id:"fehler-begehen", level:"B2", phrase:"einen Fehler | begehen",
  en:"to make a mistake (formal)", da:"yrtakeb khata2", wrong:["treffen","geben","gehen"],
  academic:{ de:"Bei der Messung wurde ein schwerer [Fehler] {begangen}.", en:"A serious error was made during the measurement.", da:"F l9iyas we93 khata2 kbir." },
  everyday:{ de:"Ich glaube, wir haben einen [Fehler] {begangen}.", en:"I think we've made a mistake.", da:"Kandenn derna wa7ed lghalta." } },

{ id:"abschied-nehmen", level:"B2", phrase:"Abschied | nehmen", use:"von + Dativ",
  en:"to say goodbye", da:"ywedde3", wrong:["machen","sagen","treffen"],
  academic:{ de:"Mit einer Feier {nahm} die Fakultät [Abschied] von ihrem Dekan.", en:"The faculty said goodbye to its dean with a celebration.", da:"B wa7ed l7efla, lkolliya wedd3at l3amid dyalha." },
  everyday:{ de:"Es fällt mir schwer, von euch [Abschied] zu {nehmen}.", en:"It's hard for me to say goodbye to you.", da:"S3ib 3liya nwedde3kom." } },

{ id:"ergebnis-kommen", level:"B2", phrase:"zu einem Ergebnis | kommen",
  en:"to reach a conclusion, to get a result", da:"ywsel l natija", wrong:["gehen","machen","treffen"],
  academic:{ de:"Die Studie {kommt} zu dem [Ergebnis], dass Schlafmangel krank macht.", en:"The study concludes that lack of sleep makes people ill.", da:"Ddirasa weslat l natija belli 9ellt nn3as katmerred." },
  everyday:{ de:"Wir haben stundenlang geredet und sind zu keinem [Ergebnis] {gekommen}.", en:"We talked for hours and didn't get anywhere.", da:"Hderna sa3at w ma wselna l 7tta natija." } },

{ id:"widerstand-leisten", level:"B2", phrase:"Widerstand | leisten", use:"gegen + Akkusativ",
  en:"to resist", da:"y9awem", wrong:["machen","geben","spielen"],
  academic:{ de:"Die Bevölkerung {leistete} [Widerstand] gegen das Bauprojekt.", en:"The population resisted the construction project.", da:"Ssokkan 9awmo lmechrou3 dyal lbni." },
  everyday:{ de:"Beim Thema Hausaufgaben {leistet} mein Sohn immer [Widerstand].", en:"When it comes to homework, my son always puts up a fight.", da:"Fach kanhdro 3la les devoirs, weldi dima kay9awem." } },

{ id:"vordergrund-stehen", level:"B2", phrase:"im Vordergrund | stehen",
  en:"to be the main focus", da:"ykoun howa l'asas", wrong:["gehen","haben","kommen"],
  academic:{ de:"In diesem Kapitel {steht} die Methodik im [Vordergrund].", en:"This chapter focuses on the methodology.", da:"F had lfesl, lmanhajiya hiya l'asas." },
  everyday:{ de:"Im Urlaub {steht} für mich die Erholung im [Vordergrund].", en:"On holiday, relaxing is what matters most to me.", da:"F l3otla, rra7a hiya l'asas 3endi." } },

{ id:"abhilfe-schaffen", level:"B2", phrase:"Abhilfe | schaffen",
  en:"to remedy a problem", da:"y7ell lmochkil", wrong:["machen","nehmen","stellen"],
  academic:{ de:"Eine bessere Planung könnte hier [Abhilfe] {schaffen}.", en:"Better planning could remedy this.", da:"Takhtit 7sen y9der y7ell had lmochkil." },
  everyday:{ de:"Bei Kopfschmerzen {schafft} oft ein Glas Wasser [Abhilfe].", en:"A glass of water often helps with a headache.", da:"Ila derrek rasek, kas dyal lma ghaliban kay3awen." } },

{ id:"acht-lassen", level:"B2", phrase:"etwas außer Acht | lassen",
  en:"to disregard something", da:"ynsa chi 7aja, ma y7sebhach", wrong:["machen","nehmen","stellen"],
  academic:{ de:"Soziale Unterschiede dürfen nicht außer [Acht] {gelassen} werden.", en:"Social differences must not be disregarded.", da:"Lforou9 l'ijtima3iya ma khasshach ttnsa." },
  everyday:{ de:"Du hast die Kosten völlig außer [Acht] {gelassen}.", en:"You completely ignored the costs.", da:"Nsiti lmasarif ga3." } },

{ id:"ablehnung-stossen", level:"B2", phrase:"auf Ablehnung | stoßen", use:"bei + Dativ",
  en:"to be met with rejection", da:"ytrfed", wrong:["gehen","fallen","kommen"],
  academic:{ de:"Der Vorschlag {stieß} bei den Gewerkschaften auf [Ablehnung].", en:"The proposal was rejected by the trade unions.", da:"Nna9abat refdo l'i9tira7." },
  everyday:{ de:"Meine Idee ist zu Hause auf [Ablehnung] {gestoßen}.", en:"My idea was met with rejection at home.", da:"Lfikra dyali terfdat f ddar." } },

{ id:"vertrag-kuendigen", level:"B2", phrase:"einen Vertrag | kündigen",
  en:"to cancel a contract", da:"ylghi l3a9d", wrong:["absagen","aufhören","ausmachen"],
  academic:{ de:"Der [Vertrag] kann mit einer Frist von drei Monaten {gekündigt} werden.", en:"The contract can be terminated with three months' notice.", da:"L3a9d y9der ytlgha b ich3ar tlt chhour 9bel." },
  everyday:{ de:"Ich will meinen [Vertrag] beim Fitnessstudio {kündigen}.", en:"I want to cancel my gym contract.", da:"Bghit nlghi l3a9d dyali m3a la salle." } },

{ id:"stellung-nehmen", level:"B2", phrase:"Stellung | nehmen", use:"zu + Dativ",
  en:"to comment on, to state one's position", da:"y3ti ra2yo f", wrong:["machen","geben","stehen"],
  academic:{ de:"Die Ministerin hat zu den Vorwürfen [Stellung] {genommen}.", en:"The minister commented on the accusations.", da:"Lwazira jawbat 3la l'ittihamat." },
  everyday:{ de:"Zu diesem Thema möchte ich nicht [Stellung] {nehmen}.", en:"I'd rather not comment on this topic.", da:"Ma bghitch n3ti ra2yi f had lmawdou3." } }

];
