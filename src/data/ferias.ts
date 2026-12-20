// src/data/ferias.ts
// Una entrada por feria. El menú "Ferias" y las rutas /ferias/:slug se crean solos
// a partir de este arreglo. Para agregar otra feria: ver instrucciones al final.

import type { FotoNavidad } from "./navidad";

export type FotoFeria = FotoNavidad;

export interface Feria {
  /** Va en la URL (/ferias/<slug>) y es el nombre de la carpeta en public/img/ferias/ */
  slug: string;
  titulo: string;
  /** Párrafos del texto de bienvenida */
  introduccion: string[];
  /** La foto que más resalta en la página */
  principal: FotoFeria;
  /** Las demás fotos, sin repetir la principal */
  fotos: FotoFeria[];
  /** Opcionales: si no existen, no se muestran. No inventar datos. */
  fecha?: string;
  horario?: string;
  lugar?: string;
}

const BASE = "/img/ferias";

/** Arma la ruta codificando espacios y caracteres especiales del nombre de archivo. */
const ruta = (slug: string, archivo: string) =>
  `${BASE}/${slug}/${encodeURIComponent(archivo)}`;

const introComun = [
  "Una feria es mucho más que una fila de puestos: es un encuentro. Es salir a caminar, saludar a los vecinos, conversar con quienes están detrás de cada emprendimiento y descubrir lo que se hace con las manos y con cariño.",
  "Cada pieza que ves aquí tiene detrás tiempo y dedicación. Al elegir algo hecho a mano, apoyas el trabajo local y te llevas un detalle con historia. ¡Gracias por acompañarnos!",
];

// Feria Navideña 2026: fotos en /public/img/ferias/feria-navidena-2026/
const archivosNavidena2026 = [
  "WhatsApp Image 2026-12-16 at 01.38.48.jpeg",
  "WhatsApp Image 2026-12-16 at 01.38.48 (1).jpeg",
  "WhatsApp Image 2026-12-16 at 01.38.48 (2).jpeg",
  "WhatsApp Image 2026-12-16 at 01.38.48 (3).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.56.jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.56 (1).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.57.jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.57 (1).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.57 (2).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.57 (3).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.57 (4).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.58.jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.58 (1).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.58 (2).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.59.jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.59 (1).jpeg",
  "WhatsApp Image 2026-12-20 at 14.30.59 (2).jpeg",
];

/** La primera feria del arreglo es la más reciente (a ella redirige /ferias). */
export const ferias: Feria[] = [
  {
    slug: "feria-navidena-2026",
    titulo: "Feria Navideña 2026",
    introduccion: introComun,
    principal: {
      src: ruta("feria-navidena-2026", "Principal.jpeg"),
      alt: "Puesto de la feria con adornos navideños y artesanías sobre las mesas, bajo un toldo blanco",
    },
    fotos: archivosNavidena2026.map((archivo, i) => ({
      src: ruta("feria-navidena-2026", archivo),
      alt: `Mesa del puesto con adornos navideños hechos a mano, foto ${i + 1}`,
    })),
    fecha: "Del 11 al 24 de diciembre de 2026",
    horario: "De 16:00 a 22:00",
    lugar: "Explanada Metro Dorsal, Recoleta, Chile",
  },

  // CÓMO AGREGAR OTRA FERIA:
  // 1. Crea public/img/ferias/<slug>/ (slug en minúsculas, sin tildes, con guiones)
  //    y deja ahí la foto principal y las demás.
  // 2. Copia el bloque de arriba al INICIO del arreglo (la más reciente va primero),
  //    cambia slug/titulo y las fotos. El menú y la ruta se actualizan solos.
];

export const feriaMasReciente = ferias[0];

export const buscarFeria = (slug: string | undefined) =>
  ferias.find((f) => f.slug === slug);
