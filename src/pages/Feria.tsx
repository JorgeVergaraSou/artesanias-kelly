// src/pages/Feria.tsx
import { useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Button, Container, Typography } from "@mui/material";
import { keyframes } from "@emotion/react";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PlaceIcon from "@mui/icons-material/Place";
import type { ReactNode } from "react";
import { buscarFeria, feriaMasReciente } from "../data/ferias";
import { buildWhatsAppLink } from "../data/whatsapp";
import VisorFoto from "../components/VisorFoto";
import {
  MOSTAZA,
  TERRACOTA,
  TERRACOTA_OSCURO,
  MENTA,
  CREMA,
  ROJO_FERIA,
  MARRON,
  MADERA,
} from "../theme/ferias";

const POR_DEFECTO = 12; // fotos "puesto" visibles antes de "Ver más fotos"
const COLORES_BANDERIN = [TERRACOTA, MOSTAZA, MENTA, ROJO_FERIA, CREMA];
const SIN_MOVIMIENTO = "@media (prefers-reduced-motion: reduce)";

const mecer = keyframes`
  0%, 100% { transform: rotate(-4deg); }
  50%      { transform: rotate(4deg); }
`;

/** Toldo de feria a rayas con borde festoneado, a todo el ancho. */
function Toldo() {
  const festones = `radial-gradient(circle at 24px 0, ${TERRACOTA} 23.5px, transparent 24px) 0 0 / 96px 24px repeat-x, radial-gradient(circle at 72px 0, ${CREMA} 23.5px, transparent 24px) 0 0 / 96px 24px repeat-x`;
  return (
    <Box aria-hidden sx={{ position: "relative", zIndex: 2 }}>
      <Box
        sx={{
          height: { xs: 40, md: 56 },
          background: `repeating-linear-gradient(90deg, ${TERRACOTA} 0 48px, ${CREMA} 48px 96px)`,
          boxShadow: "inset 0 -6px 8px rgba(0,0,0,0.12)",
          borderBottom: `3px solid ${TERRACOTA_OSCURO}`,
        }}
      />
      <Box sx={{ height: 24, background: festones, filter: "drop-shadow(0 4px 3px rgba(0,0,0,0.25))" }} />
    </Box>
  );
}

/** Guirnalda de banderines que cuelga bajo el toldo. */
function Banderines() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "relative",
        zIndex: 1,
        mt: "-4px",
        height: 64,
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        borderTop: `2px solid ${MADERA}`,
        pt: "2px",
      }}
    >
      {Array.from({ length: 60 }, (_, i) => (
        <Box
          key={i}
          sx={{
            flex: "none",
            width: 30,
            height: 44,
            bgcolor: COLORES_BANDERIN[i % COLORES_BANDERIN.length],
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transformOrigin: "50% 0",
            animation: `${mecer} ${3 + (i % 3) * 0.6}s ease-in-out ${-(i % 5) * 0.5}s infinite`,
            [SIN_MOVIMIENTO]: { animation: "none" },
          }}
        />
      ))}
    </Box>
  );
}

/** Letrero de madera con el nombre de la feria. */
function Letrero({ titulo }: { titulo: string }) {
  const cuerda = {
    content: '""',
    position: "absolute",
    top: -26,
    width: 3,
    height: 28,
    bgcolor: MADERA,
  } as const;
  return (
    <Box
      sx={{
        position: "relative",
        mx: "auto",
        mt: { xs: 5, md: 6 },
        maxWidth: 760,
        textAlign: "center",
        px: { xs: 2, md: 5 },
        py: { xs: 2, md: 3 },
        borderRadius: 2,
        border: "6px solid #4B2E17",
        color: CREMA,
        background: `repeating-linear-gradient(180deg, rgba(0,0,0,0.07) 0 2px, transparent 2px 14px), linear-gradient(180deg, #8B5A33, ${MADERA})`,
        boxShadow: "0 10px 0 rgba(75,46,23,0.35), 0 14px 24px rgba(0,0,0,0.3)",
        "&::before": { ...cuerda, left: "18%" },
        "&::after": { ...cuerda, right: "18%" },
      }}
    >
      <Typography
        component="h1"
        sx={{
          fontFamily: "'Style Script', cursive",
          fontSize: { xs: "2.6rem", md: "4.4rem" },
          lineHeight: 1.1,
          color: "#FFE9B0",
          textShadow: "0 3px 0 rgba(0,0,0,0.35)",
        }}
      >
        {titulo}
      </Typography>
    </Box>
  );
}

function Dato({ icono, etiqueta, valor }: { icono: ReactNode; etiqueta: string; valor: string }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, textAlign: "left" }}>
      <Box
        aria-hidden
        sx={{
          flex: "none",
          width: 44,
          height: 44,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          bgcolor: TERRACOTA_OSCURO,
          color: CREMA,
        }}
      >
        {icono}
      </Box>
      <Box>
        <Typography
          sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", color: TERRACOTA_OSCURO }}
        >
          {etiqueta}
        </Typography>
        <Typography sx={{ fontWeight: 600, lineHeight: 1.3 }}>{valor}</Typography>
      </Box>
    </Box>
  );
}

/** Entrada de feria (ticket) con fecha, horario y lugar. Solo muestra los datos que existan. */
function Ticket({ fecha, horario, lugar }: { fecha?: string; horario?: string; lugar?: string }) {
  if (!fecha && !horario && !lugar) return null;
  const muesca = {
    content: '""',
    position: "absolute",
    top: "50%",
    width: 28,
    height: 28,
    borderRadius: "50%",
    bgcolor: "#FBE9C6", // tono del fondo, simula el corte del ticket
    transform: "translateY(-50%)",
  } as const;
  return (
    <Box
      sx={{
        position: "relative",
        mx: "auto",
        mt: { xs: 4, md: 5 },
        maxWidth: 760,
        px: { xs: 3, md: 6 },
        py: { xs: 2.5, md: 3 },
        bgcolor: CREMA,
        color: MARRON,
        border: `3px dashed ${TERRACOTA}`,
        borderRadius: 2,
        boxShadow: "0 8px 18px rgba(74,47,27,0.3)",
        transform: "rotate(-0.6deg)",
        "&::before": { ...muesca, left: -17 },
        "&::after": { ...muesca, right: -17 },
        [SIN_MOVIMIENTO]: { transform: "none" },
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(auto-fit, minmax(190px, 1fr))" },
          gap: { xs: 2, md: 3 },
        }}
      >
        {fecha && <Dato icono={<CalendarMonthIcon />} etiqueta="Fecha" valor={fecha} />}
        {horario && <Dato icono={<AccessTimeIcon />} etiqueta="Horario" valor={horario} />}
        {lugar && <Dato icono={<PlaceIcon />} etiqueta="Lugar" valor={lugar} />}
      </Box>
      {lugar && (
        <Box textAlign="center" mt={2.5}>
          <Button
            variant="contained"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar)}`}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<PlaceIcon />}
            sx={{
              borderRadius: 8,
              px: 3,
              fontWeight: 700,
              bgcolor: TERRACOTA_OSCURO,
              "&:hover": { bgcolor: TERRACOTA },
            }}
          >
            Cómo llegar
          </Button>
        </Box>
      )}
    </Box>
  );
}

/** Cinta adhesiva decorativa para las esquinas del cartel. */
const cinta = (lado: "left" | "right") => ({
  content: '""',
  position: "absolute",
  top: -14,
  [lado]: 28,
  width: 90,
  height: 28,
  bgcolor: "rgba(227,167,47,0.78)",
  transform: `rotate(${lado === "left" ? -8 : 8}deg)`,
  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
});

export default function Feria() {
  const { slug } = useParams();
  const feria = buscarFeria(slug);
  const [verTodas, setVerTodas] = useState(false);
  const [visor, setVisor] = useState<number | null>(null);

  if (!feria) {
    return (
      <Container sx={{ textAlign: "center", py: 8, color: MARRON }}>
        <Typography variant="h5" gutterBottom sx={{ color: TERRACOTA_OSCURO }}>
          No encontramos esa feria
        </Typography>
        <Typography mb={3}>Puede que aún no esté disponible. Mira la más reciente:</Typography>
        <Button
          variant="contained"
          component={RouterLink}
          to={`/ferias/${feriaMasReciente.slug}`}
        >
          Ver {feriaMasReciente.titulo}
        </Button>
      </Container>
    );
  }

  // El visor recorre todas las fotos: la principal primero, luego las demás.
  const todas = [feria.principal, ...feria.fotos];
  const visibles = verTodas ? feria.fotos : feria.fotos.slice(0, POR_DEFECTO);
  const mensaje = `Hola, vi la ${feria.titulo} y quiero hacer un encargo.`;

  return (
    <Box sx={{ color: MARRON, overflow: "hidden" }}>
      <Toldo />
      <Banderines />

      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Letrero titulo={feria.titulo} />
        <Ticket fecha={feria.fecha} horario={feria.horario} lugar={feria.lugar} />

        {/* FOTO PRINCIPAL: cartel de feria */}
        <Box
          component="button"
          type="button"
          onClick={() => setVisor(0)}
          aria-label="Ampliar la foto principal de la feria"
          sx={{
            position: "relative",
            display: "block",
            width: "100%",
            maxWidth: 940,
            mx: "auto",
            mt: { xs: 6, md: 8 },
            p: { xs: 1, md: 1.5 },
            bgcolor: "#fff",
            border: `8px solid ${TERRACOTA}`,
            borderRadius: 2,
            cursor: "zoom-in",
            transform: "rotate(-1.2deg)",
            boxShadow: `10px 12px 0 rgba(74,47,27,0.35)`,
            transition: "transform .3s ease",
            "&:hover, &:focus-visible": { transform: "rotate(0deg) scale(1.01)", outline: "none" },
            "&::before": cinta("left"),
            "&::after": cinta("right"),
            [SIN_MOVIMIENTO]: { transition: "none" },
          }}
        >
          <Box
            component="img"
            src={feria.principal.src}
            alt={feria.principal.alt}
            sx={{
              display: "block",
              width: "100%",
              aspectRatio: "4 / 3",
              maxHeight: { md: "68vh" },
              objectFit: "cover",
            }}
          />
        </Box>

        {/* BIENVENIDA */}
        <Box sx={{ maxWidth: 720, mx: "auto", textAlign: "center", mt: { xs: 6, md: 8 } }}>
          {feria.introduccion.map((p, i) => (
            <Typography
              key={i}
              sx={{ fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.75, mb: 2 }}
            >
              {p}
            </Typography>
          ))}
        </Box>

        {/* PUESTOS */}
        {feria.fotos.length > 0 && (
          <>
            <Typography
              component="h2"
              sx={{
                mt: { xs: 5, md: 7 },
                mb: 4,
                textAlign: "center",
                fontFamily: "'Style Script', cursive",
                fontSize: { xs: "2.2rem", md: "3rem" },
                color: TERRACOTA_OSCURO,
              }}
            >
              Un paseo por los puestos
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(4, 1fr)" },
                gap: { xs: 2.5, md: 4 },
                px: { xs: 0.5, md: 2 },
              }}
            >
              {visibles.map((f, i) => (
                <Box
                  key={f.src}
                  component="button"
                  type="button"
                  onClick={() => setVisor(i + 1)} // +1 porque la principal es el índice 0
                  aria-label={`Ampliar: ${f.alt}`}
                  sx={{
                    p: { xs: 0.75, md: 1.25 },
                    pb: { xs: 3, md: 4.5 },
                    bgcolor: "#fff",
                    border: "none",
                    borderRadius: 0.5,
                    cursor: "zoom-in",
                    transform: `rotate(${i % 2 === 0 ? -2.5 : 2.5}deg)`,
                    boxShadow: "0 6px 14px rgba(74,47,27,0.35)",
                    borderTop: `4px solid ${[MOSTAZA, MENTA, TERRACOTA, ROJO_FERIA][i % 4]}`,
                    transition: "transform .25s ease, box-shadow .25s ease",
                    "&:hover, &:focus-visible": {
                      transform: "rotate(0deg) scale(1.05)",
                      boxShadow: "0 12px 24px rgba(74,47,27,0.45)",
                      outline: "none",
                      zIndex: 1,
                    },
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

            {!verTodas && feria.fotos.length > POR_DEFECTO && (
              <Box textAlign="center" mt={5}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => setVerTodas(true)}
                  sx={{
                    borderRadius: 8,
                    px: 4,
                    fontWeight: 700,
                    bgcolor: TERRACOTA_OSCURO,
                    "&:hover": { bgcolor: TERRACOTA },
                  }}
                >
                  Ver más fotos
                </Button>
              </Box>
            )}
          </>
        )}

        {/* LLAMADO A LA ACCIÓN */}
        <Box
          sx={{
            mt: { xs: 7, md: 10 },
            mx: "auto",
            maxWidth: 640,
            textAlign: "center",
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            border: `3px dashed ${TERRACOTA}`,
            bgcolor: "rgba(255,255,255,0.55)",
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: "'Style Script', cursive",
              fontSize: { xs: "2rem", md: "2.6rem" },
              color: TERRACOTA_OSCURO,
              lineHeight: 1.2,
            }}
          >
            ¿Quieres hacernos un encargo?
          </Typography>
          <Typography sx={{ mt: 1, mb: 3 }}>Escríbenos por WhatsApp y conversamos.</Typography>
          <Button
            variant="contained"
            size="large"
            color="success"
            href={buildWhatsAppLink(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<WhatsAppIcon />}
            sx={{ borderRadius: 8, px: 4, fontWeight: 700 }}
          >
            Escríbenos
          </Button>
        </Box>
      </Container>

      <VisorFoto fotos={todas} indice={visor} onCambiar={setVisor} />
    </Box>
  );
}
