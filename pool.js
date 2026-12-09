/* =========================================================================
   POOL DEI PACCHI SORPRESA
   -------------------------------------------------------------------------
   Ogni pacco (1, 2, 3, 4) ha il suo elenco. Quando qualcuno apre il pacco
   viene pescato a caso UN elemento dal suo elenco.

   Un elemento può essere:
     { testo: "Una frase" }
     { img: "img/nome-file.jpg", alt: "Descrizione breve dell'immagine" }
     { img: "img/nome-file.jpg", alt: "...", testo: "Didascalia opzionale" }

   Puoi mescolare frasi e immagini nello stesso pacco.
   Le immagini vanno nella cartella img/ (jpg, png, webp, svg, gif).
   Attenzione: su GitHub Pages i nomi dei file distinguono maiuscole e
   minuscole (Foto.JPG e foto.jpg sono file diversi).
   ========================================================================= */

window.POOL = {
  1: [
    { testo: "Il caffè della macchinetta non è buono. Ma dopo un anno insieme è diventato il nostro." },
    { testo: "Prima call con la telecamera accesa per sbaglio: superata. Niente può più fermarti." },
    { testo: "Il tuo superpotere di quest'anno: dire «ci guardo io» e poi guardarci davvero." },
    { testo: "Ricorda: anche il senior più senior, un giorno, ha chiesto dove fosse la stampante." },
    { testo: "Un anno fa non sapevi cosa volesse dire COB. Oggi lo spieghi agli altri." },
    { testo: "Premio speciale: miglior uso di «come da mail precedente» dell'anno." },
    { testo: "Che il prossimo anno ti porti meno riunioni e più pause pranzo lunghe." },
    { testo: "Da «non ho capito» a «fammi vedere, ti aiuto io»: che viaggio in un anno." }
  ],
  2: [
    { img: "img/albero.svg", alt: "Albero di Natale illuminato", testo: "Che le tue idee si accendano come queste luci." },
    { img: "img/stella.svg", alt: "Stella dorata", testo: "Sei tu la stella di questa casella." },
    { img: "img/cioccolata.svg", alt: "Tazza di cioccolata calda", testo: "Buono per una pausa caffè offerta da chi ti sta accanto." }
  ],
  3: [
    { testo: "La skill più sottovalutata dell'anno: sapere a chi chiedere." },
    { testo: "Hai imparato più cose quest'anno che in tutto l'ultimo anno di università. Più o meno." },
    { testo: "Il biliardino non conta come straordinario. Purtroppo." },
    { testo: "Prossima challenge: rispondere «sì, ce la faccio» senza aprire Google prima." },
    { testo: "Il vero team building è stato sopravvivere insieme al primo cliente." },
    { testo: "Un consiglio per i nuovi: nessuna domanda è stupida. Tranne «ma la sala riunioni è libera?», che non lo è mai." },
    { testo: "Grazie per ogni volta che hai detto «tranquillo, capita a tutti»." }
  ],
  4: [
    { img: "img/pupazzo.svg", alt: "Pupazzo di neve sorridente", testo: "Mantieni la calma di un pupazzo di neve davanti a una deadline." },
    { img: "img/campanelle.svg", alt: "Campanelle con fiocco rosso", testo: "Din don: è il suono delle notifiche in ferie. Spegnile!" },
    { img: "img/candela.svg", alt: "Candela accesa", testo: "Una piccola luce per il prossimo anno: che sia pieno di conquiste." }
  ]
};
