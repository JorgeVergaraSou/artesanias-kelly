// src/components/inicio/HeroTaller.tsx
import { Box, Button, Container, Typography } from "@mui/material";
import type { CSSObject } from "@mui/material/styles";
import { keyframes } from "@emotion/react";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { artesanias } from "../../data/artesanias";
import { buildWhatsAppLink } from "../../data/whatsapp";
import { MARRON_TEXTO, TIERRA, TIERRA_OSCURA, ROJO_NAVIDAD } from "../../theme/inicio";

const SIN_MOVIMIENTO = "@media (prefers-reduced-motion: reduce)";

// Piezas del collage: se leen de artesanias.ts por título (sin repetir rutas ni textos).
const TITULOS_COLLAGE = ["Cuadros", "Macetas", "Llaveros", "Monederos", "Porta Rollos", "Marcadores"];
const piezas = TITULOS_COLLAGE.map((t) => artesanias.find((a) => a.titulo === t)).filter(
  (a): a is (typeof artesanias)[number] => Boolean(a)
);

const balanceo = keyframes`
  0%   { transform: rotate(var(--giro)) translateY(var(--sube)); }
  35%  { transform: rotate(calc(var(--giro) * -0.6)) translateY(-6px); }
  70%  { transform: rotate(calc(var(--giro) * 0.4)) translateY(-4px); }
  100% { transform: rotate(0deg) translateY(-6px) scale(1.03); }
`;

/** Adorno de la esquina superior: cinta adhesiva (pares) o chincheta (impares). */
const adorno = (i: number): CSSObject =>
  i % 2 === 0
    ? {
        content: '""',
        position: "absolute",
        top: -12,
        left: "50%",
        width: 78,
        height: 24,
        marginLeft: "-39px",
        backgroundColor: "rgba(227,167,47,0.75)",
        transform: `rotate(${i % 4 === 0 ? -5 : 4}deg)`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
      }
    : {
        content: '""',
        position: "absolute",
        top: -8,
        left: "50%",
        width: 18,
        height: 18,
        marginLeft: "-9px",
        borderRadius: "50%",
        background: `radial-gradient(circle at 35% 30%, #ff8a80, ${ROJO_NAVIDAD} 60%, #7a1510)`,
        boxShadow: "0 3px 4px rgba(0,0,0,0.4)",
      };

function Collage() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" },
        gap: { xs: 3, md: 4 },
        px: { xs: 1, md: 2 },
        py: 2,
      }}
    >
      {piezas.map((p, i) => {
        const giro = i % 2 === 0 ? -3 : 3;
        return (
          <Box
            key={p.titulo}
            component="figure"
            sx={{
              m: 0,
              position: "relative",
              bgcolor: "#fff",
              p: { xs: 0.75, md: 1.1 },
              pb: { xs: 3.5, md: 4.5 },
              borderRadius: 0.5,
              boxShadow: "0 8px 16px rgba(74,47,27,0.35)",
              "--giro": `${giro}deg`,
              "--sube": i % 3 === 1 ? "10px" : "0px", // desfase vertical para un collage menos rígido
              transform: `rotate(${giro}deg) translateY(var(--sube))`,
              "&::before": adorno(i),
              "&:hover": { animation: `${balanceo} .7s ease-out forwards`, zIndex: 1 },
              [SIN_MOVIMIENTO]: { "&:hover": { animation: "none", transform: "rotate(0deg)" } },
            }}
          >
            <Box
              component="img"
              src={p.imagen}
              alt={`${p.titulo}: ${p.descripcion}`}
              sx={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }}
            />
            <Typography
              component="figcaption"
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: { xs: 4, md: 8 },
                textAlign: "center",
                fontFamily: "'Style Script', cursive",
                fontSize: { xs: "1.1rem", md: "1.4rem" },
                color: MARRON_TEXTO,
                lineHeight: 1,
              }}
            >
              {p.titulo}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}

export default function HeroTaller() {
  const irAProductos = () => {
    const destino = document.getElementById("categorias");
    if (!destino) return;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    destino.scrollIntoView({ behavior: reducir ? "auto" : "smooth", block: "start" });
  };

  return (
    <Box component="section" aria-label="Presentación" sx={{ py: { xs: 5, md: 8 } }}>
      <Container
        maxWidth="lg"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(300px, 5fr) 7fr" },
          gap: { xs: 4, md: 6 },
          alignItems: "center",
        }}
      >
        <Box textAlign={{ xs: "center", md: "left" }}>
          <Typography
            component="h1"
            sx={{
              fontFamily: "'Style Script', cursive",
              fontSize: { xs: "3.6rem", md: "5.6rem" },
              lineHeight: 1.05,
              color: TIERRA,
              textShadow: "0 2px 0 rgba(255,255,255,0.6)",
            }}
          >
            Artesanías Kelly
          </Typography>
          <Box
            aria-hidden
            sx={{
              width: 90,
              height: 5,
              borderRadius: 3,
              bgcolor: "secondary.main",
              my: 2,
              mx: { xs: "auto", md: 0 },
            }}
          />
          <Typography
            sx={{
              fontFamily: "'Style Script', cursive",
              fontSize: { xs: "1.7rem", md: "2.1rem" },
              lineHeight: 1.3,
              color: TIERRA_OSCURA,
              mb: 1,
            }}
          >
            El arte de reciclar
          </Typography>
          <Typography sx={{ fontSize: { xs: "1.02rem", md: "1.12rem" }, lineHeight: 1.7, color: MARRON_TEXTO, mb: 3 }}>
            Piezas únicas hechas a mano, con paciencia y cariño, que le dan una nueva vida a lo que
            otros dejarían de lado.
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1.5,
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={irAProductos}
              aria-label="Ver productos"
              sx={{ borderRadius: 8, px: 3.5, fontWeight: 700 }}
            >
              Ver productos
            </Button>
            <Button
              variant="contained"
              size="large"
              color="success"
              href={buildWhatsAppLink("Hola, quiero conocer sus productos.")}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon />}
              aria-label="Escríbenos por WhatsApp"
              sx={{ borderRadius: 8, px: 3.5, fontWeight: 700 }}
            >
              Escríbenos por WhatsApp
            </Button>
          </Box>
        </Box>

        <Collage />
      </Container>
    </Box>
  );
}
