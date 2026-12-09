# Un anno da scartare

Sito statico per GitHub Pages.

- `index.html`: lo schermo da proiettare, con 12 caselle. Le caselle 3, 6, 9 e 12, quando si aprono, mostrano un QR code che porta a un pacco sorpresa.
- `pacco1.html` … `pacco4.html`: le pagine raggiunte dai QR (casella 3 → pacco1, 6 → pacco2, 9 → pacco3, 12 → pacco4). Ogni pagina ha un solo pacco: quando si apre, mostra a caso una frase o un'immagine.
- `pool.js`: **qui si modificano le frasi e le immagini** di ogni pacco (le istruzioni sono in cima al file).
- `img/`: le immagini dei pacchi. Quelle già presenti sono segnaposto da sostituire con le vostre foto.
- `pacco.css`, `pacco.js`, `qrcode.js`: stile, logica e generatore dei QR (non serve toccarli).

## Pubblicazione

1. Caricate tutti i file nella radice del repository, mantenendo la cartella `img/`.
2. Su GitHub andate in Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
3. Aprite `https://<utente>.github.io/<repository>/`.

I QR vengono generati in base all'indirizzo da cui si apre `index.html`, quindi puntano sempre alle pagine dello stesso sito: aprite `index.html` dall'indirizzo di GitHub Pages, non dal file sul computer.
