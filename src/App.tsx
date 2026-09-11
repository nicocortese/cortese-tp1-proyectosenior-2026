import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./pages/ScrollToTop";
import CustomCursor from "./components/CustomCursor";

import Home from "./pages/Home";
import Uxui from "./pages/Uxui";
import Redes from "./pages/Redes";
import Video from "./pages/Video";
import Disenografico from "./pages/Disenografico";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/uxui" element={<Uxui />} />
        <Route path="/contenido-digital" element={<Redes />} />
        <Route path="/diseno-grafico" element={<Disenografico />} />
        <Route path="/video" element={<Video />} />
      </Routes>
    </Router>
  );
}