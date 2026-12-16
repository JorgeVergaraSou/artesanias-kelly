// src/data/estantes.ts
// Arma los "estantes" del inicio a partir de los datos existentes, sin duplicarlos:
// - src/data/artesanias.ts: una pieza destacada por categoría.
// - src/data/galeria.ts: más fotos de algunas categorías.
// Para agregar una categoría o foto, edita esos archivos.

import { artesanias } from "./artesanias";
import { galeriaFotos } from "./galeria";
import type { FotoNavidad } from "./navidad";

export interface Estante {
  id: string;
  titulo: string;
  fotos: FotoNavidad[];
}

const normalizar = (t: string) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const slug = (t: string) => normalizar(t).replace(/\s+/g, "-");

const estantesDeArtesanias: Estante[] = artesanias.map((a) => {
  const fotos: FotoNavidad[] = [
    { src: a.imagen, alt: `${a.titulo}: ${a.descripcion}` },
  ];
  const extra = galeriaFotos.find(
    (g) => normalizar(g.categoria) === normalizar(a.titulo)
  );
  extra?.fotos.forEach((f) => {
    if (!fotos.some((x) => x.src === f.imagen)) {
      fotos.push({ src: f.imagen, alt: `${a.titulo}: ${f.titulo}` });
    }
  });
  return { id: slug(a.titulo), titulo: a.titulo, fotos };
});

// Categorías de la galería que no están en artesanias.ts (hoy no hay, pero no se pierden).
const estantesSoloGaleria: Estante[] = galeriaFotos
  .filter((g) => !artesanias.some((a) => normalizar(a.titulo) === normalizar(g.categoria)))
  .map((g) => ({
    id: slug(g.categoria),
    titulo: g.categoria,
    fotos: g.fotos.map((f) => ({ src: f.imagen, alt: `${g.categoria}: ${f.titulo}` })),
  }));

export const estantes: Estante[] = [...estantesDeArtesanias, ...estantesSoloGaleria];
