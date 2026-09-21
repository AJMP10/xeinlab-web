import { Product } from '../core/models/product';

const CRISOL_DOWNLOADS = '/downloads/crisol';

export const PRODUCTS: Product[] = [
  {
    slug: 'crisol',
    name: 'Crisol',
    tagline: 'Tu banco de trabajo para mods Pokémon.',
    summary:
      'La primera herramienta de XeinLab: un editor de escritorio para transformar ROMs que ya tienes. Hoy con Pokémon Esmeralda (España) — Randomlocke, entrenadores, movimientos y más capas de partida.',
    status: 'available',
    version: '0.1.0',
    platforms: [
      {
        id: 'win-x64',
        label: 'Windows 64 bits',
        hint: 'Instalador NSIS',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.0_x64-setup.exe`,
      },
      {
        id: 'win-x86',
        label: 'Windows 32 bits',
        hint: 'Instalador NSIS',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.0_x86-setup.exe`,
      },
      {
        id: 'mac-arm',
        label: 'macOS Apple Silicon',
        hint: 'M1 / M2 / M3 · DMG',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.0_aarch64.dmg`,
      },
      {
        id: 'mac-intel',
        label: 'macOS Intel',
        hint: 'DMG',
        downloadUrl: `${CRISOL_DOWNLOADS}/Crisol_0.1.0_x64.dmg`,
      },
    ],
    highlights: [
      'Pensado para runs y experimentos, no solo para un parche suelto',
      'Randomlocke y ajustes profundos de la partida',
      'Disponible en Windows y Mac',
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
