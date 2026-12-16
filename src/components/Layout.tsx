// src/components/Layout.tsx
import { Container, Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import type { ReactNode } from "react";
import WhatsAppButton from "./WhatsAppButton";
import { fondoNavidad } from "../theme/navidad";
import { fondoFeria } from "../theme/ferias";
import { fondoPapel } from "../theme/inicio";

const esRuta = (pathname: string, base: string) =>
  pathname === base || pathname.startsWith(`${base}/`);

export default function Layout({ children }: { children: ReactNode }) {
  // "/", /navidad/* y /ferias/* usan su propio fondo de borde a borde.
  const { pathname } = useLocation();
  const esNavidad = esRuta(pathname, "/navidad");
  const esFeria = esRuta(pathname, "/ferias");
  const esInicio = pathname === "/";
  const anchoCompleto = esNavidad || esFeria || esInicio;

  let sxMain;
  if (esNavidad) {
    sxMain = {
      position: "relative",
      background: fondoNavidad,
      // Recorta la nieve (fixed) al área de <main>, sin invadir barra ni pie.
      clipPath: "inset(0)",
    } as const;
  } else if (esFeria) {
    sxMain = { position: "relative", background: fondoFeria } as const;
  } else if (esInicio) {
    sxMain = { position: "relative", background: fondoPapel } as const;
  }

  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Navbar />
      <Box component="main" flex={1} sx={sxMain}>
        {anchoCompleto ? children : <Container sx={{ py: 4 }}>{children}</Container>}
      </Box>
      <WhatsAppButton />
      <Footer />

    </Box>
  );
}
