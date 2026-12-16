// src/components/Navbar.tsx
import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { edicionesOrdenadas } from "../data/navidad";
import { ferias } from "../data/ferias";

// Fondo artesanal: terracota con degradado, trama de líneas cruzadas muy finas (tela tejida),
// hilo cosido crema y filo dorado. Todo dentro de la caja de la barra (no se sale hacia abajo,
// así no se superpone con la guirnalda de Navidad ni con el toldo de Ferias).
const TERRACOTA_CLARO = "#AD5731"; // contraste con texto blanco ≈ 5:1
const TERRACOTA_OSCURO = "#84401F";

const fondoBarra = `repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.07) 0 1px, transparent 1px 5px), linear-gradient(180deg, ${TERRACOTA_CLARO} 0%, ${TERRACOTA_OSCURO} 100%)`;

const decoracionBarra = {
  position: "relative",
  background: fondoBarra,
  boxShadow: "inset 0 -4px 8px rgba(0,0,0,0.18)",
  // filo dorado fino en el borde inferior
  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 3,
    background: "linear-gradient(90deg, #C9972B, #F3D47A 50%, #C9972B)",
    pointerEvents: "none",
  },
  // costura: hilo punteado crema
  "&::after": {
    content: '""',
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 8,
    borderTop: "2px dashed rgba(255,244,224,0.8)",
    pointerEvents: "none",
  },
} as const;

/** Subrayado dorado bajo el botón de la sección actual. */
const subrayadoActivo = (activo: boolean) =>
  activo
    ? {
        "&::after": {
          content: '""',
          position: "absolute",
          left: 14,
          right: 14,
          bottom: 3,
          height: 3,
          borderRadius: 2,
          background: "linear-gradient(90deg, #E6B84C, #F3D47A, #E6B84C)",
          boxShadow: "0 0 4px rgba(243,212,122,0.6)",
        },
      }
    : undefined;

/** ¿La ruta actual es `base` o está dentro de ella? ("/" solo coincide exacta.) */
const estaEn = (pathname: string, base: string) =>
  base === "/" ? pathname === "/" : pathname === base || pathname.startsWith(`${base}/`);

interface ItemMenu {
  etiqueta: string;
  to: string;
}

/** Botón con submenú desplegable; sirve para "Navidad", "Ferias" y futuras secciones. */
function MenuDesplegable({
  etiqueta,
  items,
  activo,
}: {
  etiqueta: string;
  items: ItemMenu[];
  activo: boolean;
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const cerrar = () => setAnchorEl(null);

  return (
    <>
      <Button
        color="inherit"
        aria-haspopup="true"
        aria-expanded={Boolean(anchorEl)}
        sx={subrayadoActivo(activo)}
        endIcon={<ArrowDropDownIcon />}
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        {etiqueta}
      </Button>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={cerrar}>
        {items.map((item) => (
          <MenuItem key={item.to} component={RouterLink} to={item.to} onClick={cerrar}>
            {item.etiqueta}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

const itemsNavidad: ItemMenu[] = edicionesOrdenadas.map((e) => ({
  etiqueta: String(e.anio),
  to: `/navidad/${e.anio}`,
}));

const itemsFerias: ItemMenu[] = ferias.map((f) => ({
  etiqueta: f.titulo,
  to: `/ferias/${f.slug}`,
}));

export default function Navbar() {
  const { pathname } = useLocation();
  const enlace = (to: string) => ({
    to,
    "aria-current": estaEn(pathname, to) ? ("page" as const) : undefined,
    sx: subrayadoActivo(estaEn(pathname, to)),
  });

  return (
    <AppBar position="static" color="primary" sx={decoracionBarra}>
      <Toolbar
        sx={{
          // En celular, los botones saltan de línea: deja aire para la costura.
          pb: { xs: 1.5, sm: 0 },
          flexWrap: "wrap",
          justifyContent: { xs: "center", sm: "flex-start" },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontFamily: "'Style Script', cursive",
            fontSize: "2rem", // Podés ajustar el tamaño aquí
          }}
        >
          Artesanías Kelly
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: { xs: "center", sm: "flex-end" },
          }}
        >
          <Button color="inherit" component={RouterLink} {...enlace("/")}>
            Inicio
          </Button>
          <Button color="inherit" component={RouterLink} {...enlace("/nosotros")}>
            Nosotros
          </Button>
          <MenuDesplegable etiqueta="Navidad" items={itemsNavidad} activo={estaEn(pathname, "/navidad")} />
          <MenuDesplegable etiqueta="Ferias" items={itemsFerias} activo={estaEn(pathname, "/ferias")} />
          <Button color="inherit" component={RouterLink} {...enlace("/contacto")}>
            Contacto
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
