// src/components/inicio/BannerTemporada.tsx
// Banner de temporada: lee la feria más reciente y la edición de Navidad más reciente.
// Se controla desde src/data/temporada.ts.
import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Typography } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PlaceIcon from "@mui/icons-material/Place";
import { temporadaActiva } from "../../data/temporada";
import { feriaMasReciente } from "../../data/ferias";
import { edicionMasReciente } from "../../data/navidad";
import { VERDE_PINO, ROJO_NAVIDAD, ORO, CREMA } from "../../theme/inicio";

const COLORES_BANDERIN = [ROJO_NAVIDAD, ORO, CREMA, "#2E8B57"];

/** Banderines colgando del borde superior de la franja. */
function Banderines() {
  return (
    <Box
      aria-hidden
      sx={{
        display: "flex",
        justifyContent: "center",
        gap: "6px",
        overflow: "hidden",
        height: 30,
      }}
    >
      {Array.from({ length: 80 }, (_, i) => (
        <Box
          key={i}
          sx={{
            flex: "none",
            width: 26,
            height: 30,
            bgcolor: COLORES_BANDERIN[i % COLORES_BANDERIN.length],
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
        />
      ))}
    </Box>
  );
}

function Dato({ icono, texto }: { icono: ReactNode; texto: string }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box aria-hidden sx={{ display: "flex", color: ORO }}>
        {icono}
      </Box>
      <Typography sx={{ fontWeight: 600 }}>{texto}</Typography>
    </Box>
  );
}

const tarjetaSx = {
  position: "relative",
  overflow: "hidden",
  borderRadius: 3,
  border: `3px dashed ${ORO}`,
  bgcolor: "rgba(255,255,255,0.06)",
  color: CREMA,
  boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
  display: "flex",
  flexDirection: "column",
} as const;

const botonSx = {
  borderRadius: 8,
  px: 3,
  fontWeight: 700,
  bgcolor: ORO,
  color: "#3a2a00",
  "&:hover": { bgcolor: "#f3cd72" },
} as const;

export default function BannerTemporada() {
  if (!temporadaActiva()) return null;

  const feria = feriaMasReciente;
  const navidad = edicionMasReciente;
  if (!feria && !navidad) return null;

  const portadaNavidad = navidad?.galerias[0]?.portada;
  const solo = !feria || !navidad; // si falta una de las dos, la otra ocupa todo el ancho

  return (
    <Box
      component="section"
      aria-label="De temporada"
      sx={{
        bgcolor: VERDE_PINO,
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 2px), linear-gradient(180deg, #14402F, #0d2c20)",
        backgroundSize: "22px 22px, auto",
        color: CREMA,
        pb: { xs: 6, md: 8 },
      }}
    >
      <Banderines />
      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 5 } }}>
        <Typography
          component="h2"
          sx={{
            textAlign: "center",
            fontFamily: "'Style Script', cursive",
            fontSize: { xs: "2.6rem", md: "3.6rem" },
            color: ORO,
            textShadow: "0 2px 6px rgba(0,0,0,0.4)",
            lineHeight: 1.1,
            mb: { xs: 3, md: 4 },
          }}
        >
          Esta temporada en Artesanías Kelly
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: solo ? "1fr" : "7fr 5fr" },
            gap: { xs: 3, md: 4 },
            maxWidth: solo ? 760 : "none",
            mx: "auto",
            alignItems: "stretch",
          }}
        >
          {feria && (
            <Box sx={tarjetaSx}>
              <Box
                component="img"
                src={feria.principal.src}
                alt={feria.principal.alt}
                loading="lazy"
                sx={{ width: "100%", height: { xs: 220, md: 260 }, objectFit: "cover", display: "block" }}
              />
              <Box sx={{ p: { xs: 2.5, md: 3 }, display: "flex", flexDirection: "column", gap: 1.2, flex: 1 }}>
                <Typography
                  component="h3"
                  sx={{ fontFamily: "'Style Script', cursive", fontSize: "2.3rem", color: ORO, lineHeight: 1.1 }}
                >
                  {feria.titulo}
                </Typography>
                {feria.fecha && <Dato icono={<CalendarMonthIcon />} texto={feria.fecha} />}
                {feria.horario && <Dato icono={<AccessTimeIcon />} texto={feria.horario} />}
                {feria.lugar && <Dato icono={<PlaceIcon />} texto={feria.lugar} />}
                <Box sx={{ mt: "auto", pt: 1.5 }}>
                  <Button
                    variant="contained"
                    component={RouterLink}
                    to={`/ferias/${feria.slug}`}
                    aria-label={`Ver la ${feria.titulo}`}
                    sx={botonSx}
                  >
                    Ver la feria
                  </Button>
                </Box>
              </Box>
            </Box>
          )}

          {navidad && portadaNavidad && (
            <Box sx={tarjetaSx}>
              <Box
                component="img"
                src={portadaNavidad.src}
                alt={portadaNavidad.alt}
                loading="lazy"
                sx={{ width: "100%", height: { xs: 220, md: 260 }, objectFit: "cover", objectPosition: "top", display: "block" }}
              />
              <Box sx={{ p: { xs: 2.5, md: 3 }, display: "flex", flexDirection: "column", gap: 1.2, flex: 1 }}>
                <Typography
                  component="h3"
                  sx={{ fontFamily: "'Style Script', cursive", fontSize: "2.3rem", color: ORO, lineHeight: 1.1 }}
                >
                  {navidad.titulo}
                </Typography>
                <Typography sx={{ lineHeight: 1.6 }}>
                  {navidad.galerias.map((g) => g.titulo).join(" · ")}
                </Typography>
                <Box sx={{ mt: "auto", pt: 1.5 }}>
                  <Button
                    variant="contained"
                    component={RouterLink}
                    to={`/navidad/${navidad.anio}`}
                    aria-label={`Ver las creaciones de ${navidad.titulo}`}
                    sx={botonSx}
                  >
                    Ver las creaciones
                  </Button>
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}
