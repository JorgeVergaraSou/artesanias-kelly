// src/components/inicio/CierreTaller.tsx
import { Box, Button, Container, Typography } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { buildWhatsAppLink } from "../../data/whatsapp";
import { MADERA_OSCURA, CREMA, ORO } from "../../theme/inicio";

export default function CierreTaller() {
  return (
    <Box
      component="section"
      aria-label="Hecho a mano"
      sx={{
        py: { xs: 6, md: 8 },
        textAlign: "center",
        color: CREMA,
        background: `repeating-linear-gradient(180deg, rgba(0,0,0,0.08) 0 2px, transparent 2px 16px), linear-gradient(180deg, #8F5E31, ${MADERA_OSCURA})`,
        borderTop: "6px solid #5b3a1b",
      }}
    >
      <Container maxWidth="sm">
        <Typography
          component="h2"
          sx={{
            fontFamily: "'Style Script', cursive",
            fontSize: { xs: "2.8rem", md: "3.6rem" },
            color: ORO,
            textShadow: "0 2px 0 rgba(0,0,0,0.35)",
            lineHeight: 1.1,
            mb: 2,
          }}
        >
          Hecho a mano, pieza por pieza
        </Typography>
        <Typography sx={{ fontSize: { xs: "1.02rem", md: "1.12rem" }, lineHeight: 1.7, mb: 3 }}>
          Cada creación se trabaja con calma y cariño. Si te gustó algo o tienes una idea en mente,
          escríbenos y la conversamos.
        </Typography>
        <Button
          variant="contained"
          size="large"
          color="success"
          href={buildWhatsAppLink("Hola, me gustaría conversar sobre una pieza hecha a mano.")}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<WhatsAppIcon />}
          aria-label="Escríbenos por WhatsApp"
          sx={{ borderRadius: 8, px: 4, fontWeight: 700 }}
        >
          Escríbenos por WhatsApp
        </Button>
      </Container>
    </Box>
  );
}
