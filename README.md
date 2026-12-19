# Anytimerbord op Netlify

Een website waarop iedereen met de link kan bijhouden wie een anytimer heeft op wie. De stand wordt opgeslagen in Netlify Blobs, via de functie in `netlify/functions/board.mjs`.

## Wat zit erin

- `public/index.html`: het bord zelf
- `netlify/functions/board.mjs`: slaat de stand op en geeft hem terug (`/api/board`)
- `netlify.toml` en `package.json`: instellingen voor Netlify

Let op: slepen naar Netlify Drop werkt hier niet, want daarmee worden functies niet meegenomen. Gebruik route A of B.

## Route A: via GitHub (niets installeren)

1. Maak een nieuwe repository aan op github.com, bijvoorbeeld `anytimerbord`.
2. Klik op "uploading an existing file" en sleep de inhoud van deze map erin: `public`, `netlify`, `netlify.toml`, `package.json`, `.gitignore` en deze README. Commit.
3. Ga naar app.netlify.com, kies "Add new project", dan "Import an existing project", en kies je GitHub-repo.
4. Laat de build-instellingen zoals Netlify ze uit `netlify.toml` haalt en klik op Deploy.
5. Onder Project configuration > General kun je de projectnaam aanpassen, bijvoorbeeld `flamingohuis-anytimers`. De link wordt dan `flamingohuis-anytimers.netlify.app`.

Elke aanpassing die je later op GitHub zet, komt vanzelf online. De stand van het bord blijft gewoon bewaard.

## Route B: met de Netlify CLI (je hebt Node.js nodig)

```
cd anytimerbord-netlify
npm install
npx netlify-cli login
npx netlify-cli deploy --prod
```

Kies bij de eerste keer "Create & configure a new project" en geef het een naam.

## Optioneel: huiscode zodat niet iedereen met de link kan aanpassen

1. Ga in Netlify naar Project configuration > Environment variables.
2. Voeg `BOARD_PIN` toe met een code naar keuze, bijvoorbeeld `4821`.
3. Deploy opnieuw (Deploys > Trigger deploy).

Iedereen kan het bord dan nog wel bekijken. Om iets aan te passen moet je één keer de huiscode invullen, en die onthoudt de browser.

## Huisgenoten aanpassen

De namen staan op twee plekken: in `public/index.html` (de regel `const P = [...]`) en in `netlify/functions/board.mjs`. Pas ze op beide plekken hetzelfde aan.
