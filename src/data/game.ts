/**
 * The single place to fill in approved content (core sentence approved by the owner on 2026-12-15).
 * Stills: real captures of the current build only (provenance in luport-games-marketing/marketing/medien/circuit-breaker/).
 * The site always shows a "Work in progress" label.
 */
export const gameName = 'Circuit Breaker - Overload';

/** Core sentence per language. null = not approved yet; the home page then shows the neutral placeholder (copy.ts). */
export const tagline: { en: string | null; de: string | null } = {
  en: 'Top-down roguelite shooter. One energy pool for weapons, shield and drive – spend it wisely.',
  de: 'Top-down-Roguelite-Shooter. Ein Energievorrat für Waffen, Schild und Antrieb – teil ihn klug ein.',
};

export interface Still {
  /** file name in public/media/ (real captures of the current build only) */
  file: string;
  width: number;
  height: number;
  alt: { en: string; de: string };
  caption: { en: string; de: string };
}
/** Real captures of the current build. Empty = the site renders nothing image-related. */
export const stills: Still[] = [
  {
    file: 'intranet-beam.webp', width: 1600, height: 900,
    alt: {
      en: 'Capture from the game: top-down view of a neon arena with a cyan grid floor and magenta walls; the player drone fires an orange beam at an enemy drone.',
      de: 'Aufnahme aus dem Spiel: Draufsicht auf eine Neon-Arena mit cyanfarbenem Gitterboden und magentafarbenen Wänden; die Drohne des Spielers feuert einen orangen Strahl auf eine Gegnerdrohne.',
    },
    caption: { en: 'Intranet arena: the drone in a firefight.', de: 'Intranet-Arena: die Drohne im Gefecht.' },
  },
  {
    file: 'intranet-rammer.webp', width: 1600, height: 900,
    alt: {
      en: 'Capture from the game: the player drone and two enemy drones close together in the middle of a neon arena, server blocks along the edge.',
      de: 'Aufnahme aus dem Spiel: die Drohne des Spielers und zwei Gegnerdrohnen dicht beieinander mitten in einer Neon-Arena, Serverblöcke am Rand.',
    },
    caption: { en: 'Close quarters with enemy drones.', de: 'Nahkampf mit Gegnerdrohnen.' },
  },
  {
    file: 'intranet-fight.webp', width: 1600, height: 900,
    alt: {
      en: 'Capture from the game: wide view of the arena edge with sparks and hits from a fight between drones, the city grid glowing in the background.',
      de: 'Aufnahme aus dem Spiel: weiter Blick auf den Rand der Arena mit Funken und Treffern aus einem Drohnenkampf, im Hintergrund leuchtet das Stadtraster.',
    },
    caption: { en: 'Fight along the arena wall.', de: 'Gefecht an der Arenawand.' },
  },
];

/** Newsletter service form target; null renders nothing. */
export const newsletterAction: string | null = null;
