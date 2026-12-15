/**
 * The single place to fill in approved content (core sentence approved by the owner on 2026-12-15).
 * Stills stay empty until approved; the site always shows a "Work in progress" label.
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
export const stills: Still[] = [];

/** Newsletter service form target; null renders nothing. */
export const newsletterAction: string | null = null;
