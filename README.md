# Un anno da scartare

Sito statico per GitHub Pages.

- `index.html`: lo schermo da proiettare, con 12 caselle. Le caselle 5, 9 e 10, quando si aprono, mostrano un QR code che porta a un pacco sorpresa.
- `img/casella1.svg`, `img/casella12.svg`: le immagini fisse delle caselle 1 e 12, mostrate nello stesso punto del QR. Per cambiarle sostituite i file (o cambiate i percorsi in `IMMAGINI_FISSE` dentro `index.html`).
- `audio/musica.mp3`: la musica di sottofondo, avviata dal pulsante «Musica» in alto a destra (si ripete in loop). Il file va aggiunto da voi, con una versione strumentale che avete il diritto di usare.
- `pacco1.html` … `pacco3.html`: le pagine raggiunte dai QR (casella 5 → pacco1, 9 → pacco2, 10 → pacco3). Ogni pagina ha un solo pacco: a ogni apertura mostra l'immagine successiva della sua cartella (ordine casuale, senza ripetizioni finché non sono uscite tutte).
- `img/pacco1/`, `img/pacco2/`, `img/pacco3/`: le immagini di ciascun pacco. Quelle già presenti sono segnaposto da sostituire con le vostre foto.
- `pool.js`: **qui si elencano i nomi dei file** di ogni cartella (le istruzioni sono in cima al file).
- `pacco.css`, `pacco.js`, `qrcode.js`: stile, logica e generatore dei QR (non serve toccarli).

## Pubblicazione

1. Caricate tutti i file nella radice del repository, mantenendo la cartella `img/`.
2. Su GitHub andate in Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
3. Aprite `https://<utente>.github.io/<repository>/`.

I QR vengono generati in base all'indirizzo da cui si apre `index.html`, quindi puntano sempre alle pagine dello stesso sito: aprite `index.html` dall'indirizzo di GitHub Pages, non dal file sul computer.
