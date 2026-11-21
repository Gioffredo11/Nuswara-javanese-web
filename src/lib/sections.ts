/**
 * Single source of truth for the homepage's top-level sections.
 *
 * Array order is the on-page (document) order. Every number shown anywhere
 * (scroll sidebar, section eyebrows, dividers) is derived from the index here,
 * so reordering or adding a section renumbers everything at once.
 *
 * `parts` lists extra on-page sections that belong to one nav item; they get a
 * letter suffix (04A, 04B) so no two sections share a number.
 */
export const NAV_SECTIONS = [
  { id: 'beranda', label: 'Beranda', shortLabel: 'Beranda', mobileLabel: 'Beranda (Pameran)', subtitle: 'Pameran Utama', primary: true },
  { id: 'sejarah', label: 'Sejarah', shortLabel: 'Sejarah', mobileLabel: 'Sejarah Jawa Tengah', subtitle: 'Kronik Peradaban', primary: true },
  { id: 'tokoh', label: 'Tokoh', shortLabel: 'Tokoh', mobileLabel: 'Tokoh & Pahlawan', subtitle: 'Ksatria & Pahlawan', route: '/tokoh', primary: true },
  { id: 'budaya', label: 'Budaya', shortLabel: 'Budaya', mobileLabel: 'Budaya & Wayangpedia', subtitle: 'Wayangpedia & Silsilah', parts: ['wayangpedia', 'family-tree'], primary: true },
  { id: 'oracle', label: 'Weton Oracle', shortLabel: 'Oracle', mobileLabel: 'Javanese Oracle (Weton)', subtitle: 'Filsafat Primbon', route: '/oracle' },
  { id: 'kuliner', label: 'Kuliner', shortLabel: 'Kuliner', mobileLabel: 'Khazanah Kuliner Jawa', subtitle: 'Cita Rasa Tradisi', route: '/kuliner', primary: true },
  { id: 'monumen', label: 'Tempat Sakral', shortLabel: 'Sakral', mobileLabel: 'Tempat Sakral & Candi', subtitle: 'Candi & Monumen', route: '/tempat-sakral', primary: true },
  { id: 'photobooth', label: 'Photobooth', shortLabel: 'Photobooth', mobileLabel: 'Web Photobooth 4-Cut', subtitle: 'Studio 4-Cut', route: '/photobooth' },
] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number]['id'];

type SectionPart = Extract<(typeof NAV_SECTIONS)[number], { parts: readonly string[] }>['parts'][number];
export type SectionId = NavSectionId | SectionPart;

const pad = (n: number) => String(n).padStart(2, '0');

/** "01".."08" for nav items; "04A"/"04B" for sub-sections that share a nav item. */
export function sectionNumber(id: SectionId): string {
  for (let i = 0; i < NAV_SECTIONS.length; i++) {
    const s = NAV_SECTIONS[i];
    if (s.id === id) return pad(i + 1);
    if ('parts' in s) {
      const p = (s.parts as readonly string[]).indexOf(id);
      if (p >= 0) return `${pad(i + 1)}${String.fromCharCode(65 + p)}`;
    }
  }
  throw new Error(`Unknown section id: ${id}`);
}
