# Statistiklabbet – koncept

**Mål (en sak):** barnet ska kunna skilja på medelvärde, median och typvärde och se vad de betyder i en datamängd.
**Målgrupp:** matematik åk 4–6 (9–12 år), iPad och touch först.
**Kärnmekanik:** händerna i stället för formeln.
- Nivå 1, medelvärde: staplar av klossar. Barnet trycker på en stapel och sedan på en lägre – en kloss flyttar. Summan ändras aldrig, och när alla staplar är lika höga är höjden medelvärdet.
- Nivå 2, median: en rad kort i oordning. Två tryck byter plats på två kort; när raden är sorterad kröns mittenkortet och är medianen.
- Nivå 3, typvärde: staplarnas höjd är antalet gånger talet förekommer. Barnet trycker på den stapel som hör till det vanligaste talet.

**5-minuterssession:** 15 uppgifter, fem per nivå, en stjärna per löst uppgift, nivåskärm mellan nivåerna och en slutskärm med ★ 15 av 15.
**Belöning barnet kan berätta om:** "Jag flyttade klossar tills alla staplar var lika höga – då var medelvärdet 4."
**Vad barnet lär:** att medelvärdet är en utjämning som bevarar summan, att medianen är mitten efter sortering, och att typvärdet är det vanligaste värdet – tre olika svar på frågan "var ligger mitten?".
**Lgr22:** matematik åk 4–6, "Lägesmåtten medelvärde, typvärde och median samt hur de kan användas i statistiska undersökningar." (MA.4-6.4.4)
**Varför iPad:** allt är två tryck; inga små mål (kort 47–110 px, staplar 44–92 px), ingen scroll, ingen text som måste läsas för att veta vad man ska göra – fel dragning säger "flytta en kloss från en stapel som är högre".

## Testplan (mätbar)
1. Alla fyra vyer (1024×768, 768×1024, 390×844, 1440×900): scrollHeight−innerHeight = 0 och scrollWidth−innerWidth = 0 efter startskärmen.
2. Alla synliga knappar ≥ 44 px i båda riktningarna, i alla tre nivåer.
3. En hel session spelas med Input.dispatchTouchEvent: 15/15, två nivåskärmar, ★ 15 av 15.
4. Fel dragning ändrar inga värden och säger rätt rad; två fel i nivå 3 får rätt stapel att pulsera.
5. Kottens hörn (80×80) tomt i alla tre nivåer och alla storlekar.
6. Faktakontroll i verify.cjs: medelvärdet räknas om och måste vara ett heltal, medianen räknas om ur sorterad lista, typvärdet måste vara entydigt – och förklaringen måste säga samma tal.
7. Röst: varje mening som appen säger har en mp3 (omni), `speechSynthesis` förekommer 0 gånger, och en mp3 faktiskt efterfrågas vid spel.
8. Kortbild: 1200×900, ett spelmoment, ingen pålagd text.
