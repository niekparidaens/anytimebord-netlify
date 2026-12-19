# Anytimerbord op Netlify

Een website waarop iedereen met de link kan bijhouden wie een anytimer heeft op wie. De stand wordt opgeslagen in Netlify Blobs, via de functie in `netlify/functions/board.mjs`.

## Wat zit erin

- `public/index.html`: het bord zelf
- `netlify/functions/board.mjs`: slaat de stand op en geeft hem terug (`/api/board`)
- `netlify.toml` en `package.json`: instellingen voor Netlify
