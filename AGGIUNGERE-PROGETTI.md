# Aggiungere un progetto

1. Copia l’immagine nella cartella `public/projects/`. Usa un nome semplice, per esempio `nuovo-sito.webp`.
2. Apri `src/data/projects.json` e aggiungi un oggetto alla lista. Basta questo file: titoli, immagini, filtri e anteprima si aggiornano automaticamente.
3. Esegui `npm run build`. Il controllo segnala immagini mancanti, categorie errate e ID duplicati. Pubblica il risultato con il tuo flusso abituale.

Esempio da copiare, separandolo dagli altri oggetti con una virgola:

```json
{
  "id": "nuovo-sito",
  "name": "Nome del progetto",
  "category": "website",
  "image": "/projects/nuovo-sito.webp",
  "imageType": "screenshot",
  "liveUrl": "https://esempio.it",
  "badge": { "it": "Sito vetrina", "en": "Website" },
  "tags": ["React", "Tailwind"]
}
```

- `id`: identificatore unico e stabile, anche quando cambi l’ordine.
- `name`: nome mostrato nella scheda. Può essere un testo oppure `{ "it": "Nome italiano", "en": "English name" }`.
- `category`: `website` per siti, `mobile` per app, `webapp` per applicazioni web.
- `imageType`: `screenshot` per schermate e fotografie; `icon` per icone quadrate o loghi. Le immagini restano sempre intere, senza deformazioni o ritagli. La modalità icona aggiunge spazio attorno all’immagine.
- `badge` e `tags`: facoltativi. Anche i singoli tag possono avere traduzioni `it`/`en`.
- `alt`: descrizione facoltativa dell’immagine, anche bilingue. In sua assenza viene usato il nome del progetto.
- `published`: imposta `false` per tenere un progetto in bozza.

L’ordine degli oggetti è l’ordine delle schede. Puoi riordinare, aggiungere o rimuovere progetti senza toccare componenti o CSS.

Per schermate web usa immagini orizzontali nitide, idealmente larghe almeno 1200 px, senza la barra del browser. Per le app usa un’icona quadrata. WebP è consigliato; PNG e JPG funzionano. L’anteprima permette di vedere l’immagine intera e di aprire l’originale per ingrandirla ulteriormente sul telefono.
