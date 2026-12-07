/* data.js – Statistiklabbet. Alla uppgifter står här; app.js ritar dem. */
window.STAT = {
  NIVAER: [
    { n: 1, intro: "Nivå ett. Jämna ut staplarna tills alla är lika höga. Då har du medelvärdet." },
    { n: 2, intro: "Nivå två. Sortera talen genom att byta plats på två kort. Talet i mitten är medianen." },
    { n: 3, intro: "Nivå tre. Tryck på den stapel som hör till det tal som förekommer flest gånger. Det är typvärdet." }
  ],
  UPPGIFTER: [
    /* Nivå 1 – medelvärde genom utjämning. Medelvärdet blir alltid ett heltal. */
    { niva: 1, typ: "medel", varden: [3, 5, 4],
      fraga: "Jämna ut staplarna. Vilket blir medelvärdet?",
      forklaring: "Alla staplar är fyra höga. Medelvärdet är 4." },
    { niva: 1, typ: "medel", varden: [2, 4, 6],
      fraga: "Jämna ut staplarna. Vilket blir medelvärdet?",
      forklaring: "Alla staplar är fyra höga. Medelvärdet är 4." },
    { niva: 1, typ: "medel", varden: [5, 3, 4, 4],
      fraga: "Jämna ut staplarna. Vilket blir medelvärdet?",
      forklaring: "Alla staplar är fyra höga. Medelvärdet är 4." },
    { niva: 1, typ: "medel", varden: [6, 2, 7, 1],
      fraga: "Jämna ut staplarna. Vilket blir medelvärdet?",
      forklaring: "Alla staplar är fyra höga. Medelvärdet är 4." },
    { niva: 1, typ: "medel", varden: [3, 7, 5, 6, 4],
      fraga: "Jämna ut staplarna. Vilket blir medelvärdet?",
      forklaring: "Alla staplar är fem höga. Medelvärdet är 5." },

    /* Nivå 2 – median: sortera korten, mittenkortet är medianen. */
    { niva: 2, typ: "median", varden: [7, 2, 5, 3, 9],
      fraga: "Byt plats på korten tills de står i storleksordning. Vilket tal står i mitten?",
      forklaring: "I ordning blir det 2, 3, 5, 7 och 9. Talet i mitten är 5, så medianen är 5." },
    { niva: 2, typ: "median", varden: [4, 8, 1, 6, 3],
      fraga: "Byt plats på korten tills de står i storleksordning. Vilket tal står i mitten?",
      forklaring: "I ordning blir det 1, 3, 4, 6 och 8. Talet i mitten är 4, så medianen är 4." },
    { niva: 2, typ: "median", varden: [12, 7, 9, 5, 11],
      fraga: "Byt plats på korten tills de står i storleksordning. Vilket tal står i mitten?",
      forklaring: "I ordning blir det 5, 7, 9, 11 och 12. Talet i mitten är 9, så medianen är 9." },
    { niva: 2, typ: "median", varden: [6, 2, 9, 4, 7, 1, 8],
      fraga: "Byt plats på korten tills de står i storleksordning. Vilket tal står i mitten?",
      forklaring: "I ordning blir det 1, 2, 4, 6, 7, 8 och 9. Talet i mitten är 6, så medianen är 6." },
    { niva: 2, typ: "median", varden: [15, 3, 11, 7, 5, 9, 13],
      fraga: "Byt plats på korten tills de står i storleksordning. Vilket tal står i mitten?",
      forklaring: "I ordning blir det 3, 5, 7, 9, 11, 13 och 15. Talet i mitten är 9, så medianen är 9." },

    /* Nivå 3 – typvärde: stapelns höjd är antalet gånger talet förekommer. */
    { niva: 3, typ: "typvarde", varden: [3, 5, 5, 4, 5],
      fraga: "Tryck på det tal som förekommer flest gånger.",
      forklaring: "Fem förekommer tre gånger, fler än något annat tal. Typvärdet är 5." },
    { niva: 3, typ: "typvarde", varden: [2, 2, 4, 6, 2],
      fraga: "Tryck på det tal som förekommer flest gånger.",
      forklaring: "Två förekommer tre gånger, fler än något annat tal. Typvärdet är 2." },
    { niva: 3, typ: "typvarde", varden: [7, 8, 7, 9, 7, 8],
      fraga: "Tryck på det tal som förekommer flest gånger.",
      forklaring: "Sju förekommer tre gånger och åtta två gånger. Typvärdet är 7." },
    { niva: 3, typ: "typvarde", varden: [1, 3, 3, 3, 5, 1],
      fraga: "Tryck på det tal som förekommer flest gånger.",
      forklaring: "Tre förekommer tre gånger, fler än något annat tal. Typvärdet är 3." },
    { niva: 3, typ: "typvarde", varden: [6, 4, 6, 8, 6, 4],
      fraga: "Tryck på det tal som förekommer flest gånger.",
      forklaring: "Sex förekommer tre gånger och fyra två gånger. Typvärdet är 6." }
  ],
  RATT: "Rätt!",
  FEL1: "Nästan. Prova igen.",
  FEL2: "Titta på den här.",
  FEL_KORG: "Flytta en kloss från en stapel som är högre.",
  FEL_MEDEL: "Nu är alla staplar lika höga.",
  NIVA_KLAR: "Snyggt! Nu går vi vidare till nästa nivå.",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du kan medelvärde, median och typvärde."
};
