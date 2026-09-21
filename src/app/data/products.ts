import { Product } from '../core/models/product';

export const PRODUCTS: Product[] = [
  {
    slug: 'forge',
    name: 'Forge',
    tagline: 'Modifica ROMs Pokémon en tu escritorio.',
    summary:
      'Laboratorio de escritorio para crear copias modificadas a partir de ROMs que ya tienes. Hoy: Pokémon Esmeralda (España) — Randomlocke, entrenadores, movimientos y más.',
    status: 'available',
    platforms: [
      { id: 'win-x64', label: 'Windows 64 bits' },
      { id: 'win-x86', label: 'Windows 32 bits' },
      { id: 'mac-arm', label: 'macOS Apple Silicon' },
      { id: 'mac-intel', label: 'macOS Intel' },
    ],
    highlights: [
      'Perfiles y exportación local — tu ROM no sale de tu máquina',
      'Herramientas de Randomlocke y ajustes de partida',
      'Instaladores para Windows y Mac',
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
