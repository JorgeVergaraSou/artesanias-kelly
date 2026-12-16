// src/theme/inicio.ts
// Paleta y fondo de la página de inicio ("taller artesanal"), compartidos con Layout.

export const PAPEL = "#F3E4C8";
export const KRAFT = "#E3C99A";
export const MADERA_CLARA = "#C79A62";
export const MADERA_OSCURA = "#8A5A2B";
export const MARRON_TEXTO = "#4A2F1B";
export const TIERRA = "#A0522D"; // = primary.main del tema
export const TIERRA_OSCURA = "#7E3E1E"; // texto sobre papel (buen contraste)
export const VERDE_PINO = "#14402F";
export const ROJO_NAVIDAD = "#B3261E";
export const ORO = "#E6B84C";
export const CREMA = "#FFF8F0";

// Papel kraft con fibras sutiles.
export const fondoPapel = `repeating-linear-gradient(0deg, rgba(120,80,40,0.035) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(120,80,40,0.03) 0 1px, transparent 1px 4px), radial-gradient(ellipse at 15% 0%, #FFF6E6 0%, transparent 55%), ${PAPEL}`;
