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
import { Link as RouterLink } from "react-router-dom";
import { edicionesOrdenadas } from "../data/navidad";
import { ferias } from "../data/ferias";

interface ItemMenu {
  etiqueta: string;
  to: string;
}

/** Botón con submenú desplegable; sirve para "Navidad", "Ferias" y futuras secciones. */
function MenuDesplegable({ etiqueta, items }: { etiqueta: string; items: ItemMenu[] }) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const cerrar = () => setAnchorEl(null);

  return (
    <>
      <Button
        color="inherit"
        aria-haspopup="true"
        aria-expanded={Boolean(anchorEl)}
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
  return (
    <AppBar position="static" color="primary">
      <Toolbar
        sx={{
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
          <Button color="inherit" component={RouterLink} to="/">
            Inicio
          </Button>
          <Button color="inherit" component={RouterLink} to="/nosotros">
            Nosotros
          </Button>
          <MenuDesplegable etiqueta="Navidad" items={itemsNavidad} />
          <MenuDesplegable etiqueta="Ferias" items={itemsFerias} />
          <Button color="inherit" component={RouterLink} to="/contacto">
            Contacto
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
