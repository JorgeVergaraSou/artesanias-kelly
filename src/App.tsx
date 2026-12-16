// src/App.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contact";
import Navidad from "./pages/Navidad";
import Feria from "./pages/Feria";
import Layout from "./components/Layout";
import { edicionMasReciente } from "./data/navidad";
import { feriaMasReciente } from "./data/ferias";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route
          path="/navidad"
          element={<Navigate to={`/navidad/${edicionMasReciente.anio}`} replace />}
        />
        <Route path="/navidad/:anio" element={<Navidad />} />
        <Route
          path="/ferias"
          element={<Navigate to={`/ferias/${feriaMasReciente.slug}`} replace />}
        />
        <Route path="/ferias/:slug" element={<Feria />} />
      </Routes>
    </Layout>
  );
}

export default App;
