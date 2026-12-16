// src/data/temporada.ts
// Configuración del banner de temporada de la página de inicio.
// El contenido (feria y Navidad) se lee de src/data/ferias.ts y src/data/navidad.ts.

export interface ConfigTemporada {
  /** Interruptor manual: false oculta el banner. */
  activo: boolean;
  /** Opcional: último día en que se muestra, en formato ISO "AAAA-MM-DD" (inclusive). */
  hasta?: string;
}

export const temporada: ConfigTemporada = {
  activo: true,
  hasta: "2026-12-24",
};

/** ¿Hay que mostrar el banner hoy? Falso si está desactivado o ya pasó la fecha límite. */
export const temporadaActiva = (hoy: Date = new Date()): boolean => {
  if (!temporada.activo) return false;
  if (!temporada.hasta) return true;
  // Hasta el final de ese día, en hora local.
  const limite = new Date(`${temporada.hasta}T23:59:59`);
  return Number.isNaN(limite.getTime()) ? true : hoy <= limite;
};
