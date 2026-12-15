# Circuit Breaker – Overload: Webseite

Astro-Seite (EN unter `/`, DE unter `/de/`) für `https://games.luport.de/circuit-breaker/`, gebaut auf `@luport/site-kit` (lokal `file:../luport-site-kit`).

**Stand:** Der Kern-Satz ist freigegeben und steht auf der Seite (`tagline` in `src/data/game.ts`). Bilder gibt es hier noch nicht (`stills` ist leer, dann wird nichts Bildbezogenes gerendert). Jede Seite trägt das Etikett „Work in progress“ / „In Arbeit“.

- `npm install && npm test` baut die Seite zweimal (echt mit null Beiträgen, und mit `tests/fixtures/devlog/`) und prüft das HTML.
- **Einzige Stelle zum Ausfüllen:** `src/data/game.ts`: `tagline` (`{en, de}`; bei `null` erschiene der neutrale Platzhalter aus `src/data/copy.ts`) und `stills` (leer = nichts Bildbezogenes wird gerendert). Bilder nur aus echten Aufnahmen des aktuellen Builds in `public/media/`.
- Regeln: alles WIP, kein Wishlist-Link, keine Aussagen zu Plattformen, Preis oder Release.
- Beiträge (Vertrag mit der Marketing-Pipeline): `src/content/devlog/<lang>/<JJJJ-MM-TT>-<slug>.md`, Bilder in `public/media/devlog/<slug>/`, Frontmatter nach `devlogSchema`. RSS: `<base>/devlog/rss.xml`, DE: `<base>/de/devlog/rss.xml`.
- Impressum und Datenschutz liegen nicht hier, sondern auf der Übersicht (`games.luport.de`); der Footer verlinkt dorthin.
- CI-Deploy (`.github/workflows/deploy.yml`): Push auf `main` testet, baut und veröffentlicht auf GitHub Pages. Voraussetzung: keine. Der Workflow checkt dieses Repo nach `site/` und `luport-games/luport-site-kit` (Tag in `KIT_REF`, aktuell `v5`) nach `luport-site-kit/` aus, sodass `file:../luport-site-kit` auch im CI gilt (npm 12 lädt keine git-Abhängigkeiten). Neue Kit-Version: Tag im Kit setzen und `KIT_REF` anpassen.

## Rechte / Rights

© Fabrizio La Verde / Luport. Alle Rechte vorbehalten. Der Code und die Inhalte dieses Repos sind öffentlich einsehbar, aber nicht frei lizenziert.

© Fabrizio La Verde / Luport. All rights reserved. The code and content of this repository are publicly viewable but not freely licensed.
