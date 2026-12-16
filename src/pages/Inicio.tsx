// src/pages/Inicio.tsx
import HeroTaller from "../components/inicio/HeroTaller";
import BannerTemporada from "../components/inicio/BannerTemporada";
import Estantes from "../components/inicio/Estantes";
import CierreTaller from "../components/inicio/CierreTaller";

export default function Inicio() {
  return (
    <>
      <HeroTaller />
      <BannerTemporada />
      <Estantes />
      <CierreTaller />
    </>
  );
}
