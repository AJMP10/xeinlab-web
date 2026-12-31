import { Product } from '../core/models/product';

const CRISOL_DOWNLOADS = '/downloads/crisol';

export const PRODUCTS: Product[] = [
  {
    slug: 'crisol',
    name: 'Crisol',
    tagline: 'Tu banco de trabajo para mods Pokémon.',
    summary:
      'Editor de escritorio para transformar ROMs que ya tienes. Randomlocke, filtros y scripts sobre GB, GBC, GBA, DS y 3DS (Ultrasol / Ultraluna), siempre en versión española.',
    status: 'beta',
    version: '0.1.7',
    notice:
      'Beta: de momento solo ROMs en versión española. En 3DS: X/Y, ORAS, Sol/Luna y Ultrasol/Ultraluna con filtros UPR y Randomlocke (SET, shiny, sin objetos en combate, Liga, tiendas, iniciales, megas, café→Recuerda, etc.).',
    platforms: [
      {
        id: 'win-x64',
        label: 'Windows 64 bits',
        hint: 'Instalador NSIS',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.7_x64-setup.exe`,
      },
      {
        id: 'win-x86',
        label: 'Windows 32 bits',
        hint: 'Instalador NSIS',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.7_x86-setup.exe`,
      },
      {
        id: 'mac-arm',
        label: 'macOS Apple Silicon',
        hint: 'M1 / M2 / M3 · DMG (aún 0.1.0 hasta regenerar en Actions)',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.0_aarch64.dmg`,
      },
      {
        id: 'mac-intel',
        label: 'macOS Intel',
        hint: 'DMG (aún 0.1.0 hasta regenerar en Actions)',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.0_x64.dmg`,
      },
    ],
    highlights: [
      'Fase beta — catálogo de juegos en expansión',
      'GB → 3DS (Ultrasol / Ultraluna) en español',
      'Randomlocke 3DS: SET, shiny, Liga, tiendas y scripts',
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function statusLabel(status: Product['status']): string {
  switch (status) {
    case 'beta':
      return 'Beta';
    case 'available':
      return 'Disponible';
    case 'soon':
      return 'Pronto';
  }
}
