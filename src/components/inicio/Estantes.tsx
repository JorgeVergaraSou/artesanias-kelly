// src/components/inicio/Estantes.tsx
// Categorías como "estantes": etiqueta colgada + tira horizontal de piezas sobre una repisa.
import { useEffect, useRef, useState } from "react";
import { Box, Container, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { estantes, type Estante as EstanteDatos } from "../../data/estantes";
import VisorFoto from "../VisorFoto";
import {
  KRAFT,
  MADERA_CLARA,
  MADERA_OSCURA,
  MARRON_TEXTO,
  TIERRA_OSCURA,
} from "../../theme/inicio";

const SIN_MOVIMIENTO = "@media (prefers-reduced-motion: reduce)";

const flechaSx = {
  position: "absolute",
  top: "42%",
  transform: "translateY(-50%)",
  zIndex: 2,
  display: { xs: "none", md: "inline-flex" },
  bgcolor: "rgba(74,47,27,0.78)",
  color: "#fff",
  "&:hover": { bgcolor: "rgba(74,47,27,0.95)" },
} as const;

/** Etiqueta de cartón colgada con hilo. */
function Etiqueta({ texto }: { texto: string }) {
  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-block",
        mt: 3,
        ml: { xs: 2, md: 3 },
        px: 3,
        py: 0.8,
        bgcolor: KRAFT,
        color: MARRON_TEXTO,
        borderRadius: "4px 14px 4px 14px",
        border: `2px solid ${MADERA_CLARA}`,
        boxShadow: "0 3px 6px rgba(74,47,27,0.3)",
        transform: "rotate(-1.5deg)",
        // orificio y hilo
        "&::before": {
          content: '""',
          position: "absolute",
          top: 8,
          left: 8,
          width: 9,
          height: 9,
          borderRadius: "50%",
          bgcolor: "#6b4a2a",
          boxShadow: "inset 0 1px 2px rgba(0,0,0,0.5)",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          top: -26,
          left: 12,
          width: 2,
          height: 30,
          bgcolor: "#6b4a2a",
          transform: "rotate(8deg)",
          transformOrigin: "bottom",
        },
      }}
    >
      <Typography
        component="h3"
        sx={{
          fontFamily: "'Style Script', cursive",
          fontSize: { xs: "1.8rem", md: "2.1rem" },
          lineHeight: 1.2,
          pl: 1.5,
        }}
      >
        {texto}
      </Typography>
    </Box>
  );
}

function EstanteVista({ estante }: { estante: EstanteDatos }) {
  const tira = useRef<HTMLDivElement>(null);
  const [visor, setVisor] = useState<number | null>(null);
  const [desborda, setDesborda] = useState(false);

  // Muestra las flechas solo si hay piezas fuera de la vista.
  useEffect(() => {
    const el = tira.current;
    if (!el) return;
    const medir = () => setDesborda(el.scrollWidth > el.clientWidth + 4);
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, [estante.fotos.length]);

  const desplazar = (dir: number) =>
    tira.current?.scrollBy({ left: dir * tira.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <Box component="article" aria-label={estante.titulo}>
      <Etiqueta texto={estante.titulo} />

      <Box sx={{ position: "relative", mt: 1 }}>
        {desborda && (
          <>
            <IconButton
              aria-label={`Ver piezas anteriores de ${estante.titulo}`}
              onClick={() => desplazar(-1)}
              sx={{ ...flechaSx, left: 4 }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              aria-label={`Ver más piezas de ${estante.titulo}`}
              onClick={() => desplazar(1)}
              sx={{ ...flechaSx, right: 4 }}
            >
              <ChevronRightIcon />
            </IconButton>
          </>
        )}

        {/* PIEZAS */}
        <Box
          ref={tira}
          sx={{
            display: "flex",
            alignItems: "flex-end",
            gap: { xs: 2, md: 2.5 },
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            pt: 2,
            px: { xs: 2, md: 3 },
          }}
        >
          {estante.fotos.map((f, i) => (
            <Box
              key={f.src}
              component="button"
              type="button"
              onClick={() => setVisor(i)}
              aria-label={`Ampliar: ${f.alt}`}
              sx={{
                flex: "none",
                scrollSnapAlign: "start",
                width: { xs: 150, md: 170 },
                p: 0.75,
                bgcolor: "#fff",
                border: "none",
                borderRadius: 0.5,
                cursor: "zoom-in",
                boxShadow: "0 6px 10px rgba(74,47,27,0.35)",
                transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)`,
                transformOrigin: "bottom center",
                transition: "transform .25s ease",
                "&:hover, &:focus-visible": {
                  transform: "rotate(0deg) translateY(-6px)",
                  outline: "none",
                },
                "&:focus-visible": { boxShadow: `0 0 0 3px ${TIERRA_OSCURA}` },
                [SIN_MOVIMIENTO]: { transition: "none" },
              }}
            >
              <Box
                component="img"
                src={f.src}
                alt={f.alt}
                loading="lazy"
                sx={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }}
              />
            </Box>
          ))}
        </Box>

        {/* REPISA */}
        <Box
          aria-hidden
          sx={{
            height: 20,
            mt: "-2px",
            borderRadius: "3px",
            background: `repeating-linear-gradient(90deg, rgba(0,0,0,0.06) 0 2px, transparent 2px 38px), linear-gradient(180deg, ${MADERA_CLARA} 0%, ${MADERA_CLARA} 55%, ${MADERA_OSCURA} 56%, #6f4521 100%)`,
            boxShadow: "0 8px 10px rgba(74,47,27,0.35)",
          }}
        />
      </Box>

      <VisorFoto fotos={estante.fotos} indice={visor} onCambiar={setVisor} />
    </Box>
  );
}

export default function Estantes() {
  return (
    <Box id="categorias" component="section" aria-label="Productos" sx={{ py: { xs: 6, md: 8 }, scrollMarginTop: 8 }}>
      <Container maxWidth="lg">
        <Typography
          component="h2"
          sx={{
            textAlign: "center",
            fontFamily: "'Style Script', cursive",
            fontSize: { xs: "2.8rem", md: "3.8rem" },
            color: TIERRA_OSCURA,
            lineHeight: 1.1,
            mb: { xs: 1, md: 2 },
          }}
        >
          Nuestros productos
        </Typography>
        <Typography sx={{ textAlign: "center", color: MARRON_TEXTO, mb: 2 }}>
          Desliza cada estante para ver más piezas y toca una foto para verla en grande.
        </Typography>

        {/* Dos estantes por fila desde 900px; si el último queda solo, se centra. */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            columnGap: 5,
            rowGap: { xs: 4, md: 6 },
            "--gap": "40px",
          }}
        >
          {estantes.map((e) => (
            <Box
              key={e.id}
              sx={{
                flex: { xs: "0 0 100%", md: "0 0 calc((100% - var(--gap)) / 2)" },
                minWidth: 0,
              }}
            >
              <EstanteVista estante={e} />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
