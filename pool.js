/* =========================================================================
   IMMAGINI DEI PACCHI SORPRESA
   -------------------------------------------------------------------------
   Ogni pacco ha la sua cartella di immagini:
     pacco 1 (casella 5)  -> img/pacco1/
     pacco 2 (casella 9)  -> img/pacco2/
     pacco 3 (casella 10) -> img/pacco3/

   Per aggiungere una foto:
     1. copiala nella cartella del pacco;
     2. scrivi qui sotto il nome del file, tra virgolette, nell'elenco
        di quel pacco (il sito non può leggere da solo il contenuto
        delle cartelle, quindi va elencato).

   Ogni volta che il pacco viene aperto mostra l'immagine successiva:
   le immagini ciclano in ordine casuale, e nessuna si ripete finché
   non sono uscite tutte.

   Formati: jpg, png, webp, svg, gif.
   Attenzione: su GitHub Pages i nomi dei file distinguono maiuscole e
   minuscole (Foto.JPG e foto.jpg sono file diversi).
   ========================================================================= */

window.POOL = {
  1: [
    "albero.svg",
    "stella.svg"
  ],
  2: [
    "cioccolata.svg",
    "pupazzo.svg"
  ],
  3: [
    "campanelle.svg",
    "candela.svg"
  ]
};
