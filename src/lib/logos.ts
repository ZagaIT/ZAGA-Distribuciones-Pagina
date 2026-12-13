import type { ImageMetadata } from 'astro';

// Logos del catálogo, buscados por nombre de archivo normalizado.
const logos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/marcas/*.{png,jpg,jpeg,svg,webp}', { eager: true });

export const norm = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

const porArchivo = new Map(
  Object.entries(logos).map(([path, mod]) => [norm(path.split('/').pop()!.replace(/\.[^.]+$/, '')), mod.default])
);

// Fotos de producto, no logotipos (ver PENDIENTE en data/marcas.ts): se muestran como nombre.
const fotos = new Set(['condumex', 'argos', 'viakon', 'indianawirecable', 'generalcable', 'condulac', 'kobrex'].map(norm));

export const getBrandLogo = (name: string): ImageMetadata | null =>
  fotos.has(norm(name)) ? null : porArchivo.get(norm(name)) ?? null;
