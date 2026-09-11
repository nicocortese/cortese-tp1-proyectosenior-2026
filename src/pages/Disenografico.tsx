import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
} from "lucide-react";

// UmaiVerse assets
import posterUmaiverse from "../assets/posterumaiverse.jpg";
import identidad from "../assets/identidadumaiverse.jpg";
import slogan from "../assets/sloganumaiverse.jpg";
import palabras from "../assets/palabrasumaiverse.jpg";
import publico from "../assets/publicoumaiverse.jpg";
import concepto from "../assets/conceptoumaiverse.jpg";
import moodboard from "../assets/moodboardumaiverse.jpg";
import identidadvisual from "../assets/identidadvisualumaiverse.jpg";
import logo from "../assets/logoumaiverse.jpg";
import variantes from "../assets/variantesumaiverse.jpg";
import paleta from "../assets/paletaumaiverse.jpg";
import tipografia from "../assets/tipografiaumiaverse.jpg";
import afiches from "../assets/afichesumaiverse.jpg";
import folleto from "../assets/folletoumaiverse.jpg";
import volante from "../assets/volanteumaiverse.jpg";
import redes from "../assets/rsumaiverse.jpg";

const UMAIVERSE_GALLERY = [
  { id: 1, title: "Identidad", src: identidad },
  { id: 2, title: "Slogan", src: slogan },
  { id: 3, title: "Palabras", src: palabras },
  { id: 4, title: "Público objetivo", src: publico },
  { id: 5, title: "Concepto", src: concepto },
  { id: 6, title: "Moodboard", src: moodboard },
  { id: 7, title: "Identidad visual", src: identidadvisual },
  { id: 8, title: "Logo", src: logo },
  { id: 9, title: "Variantes", src: variantes },
  { id: 10, title: "Paleta cromática", src: paleta },
  { id: 11, title: "Tipografía", src: tipografia },
  { id: 12, title: "Afiches", src: afiches },
  { id: 13, title: "Folleto", src: folleto },
  { id: 14, title: "Volante", src: volante },
  { id: 15, title: "Redes Sociales", src: redes },
];

interface GraphicPiece {
  id?: string | number;
  title: string;
  category?: string;
  image: string;
  tools?: string[];
}

export default function Disenografico() {
  const lightBlue = "#B0E0E6";
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<GraphicPiece | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollUmaiverse = (direction: "left" | "right") => {
    const container = document.getElementById("umaiverse-carousel-container");
    if (container) {
      const scrollAmount = 450;
      const maxScroll = container.scrollWidth - container.clientWidth;

      if (direction === "right") {
        if (container.scrollLeft >= maxScroll - 20) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      } else {
        if (container.scrollLeft <= 20) {
          container.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
          container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        }
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen bg-[#0E0E10] text-[#F6F6F6] font-body selection:bg-[#B0E0E6]/30 pb-32">
      {/* HEADER */}
      <div className="px-6 md:px-12 lg:px-24 pt-16 md:pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-3 text-[#F6F6F6]/50 hover:text-[#B0E0E6] transition-colors font-bold uppercase tracking-[0.2em] text-xs"
          >
            <ArrowLeft size={16} /> Volver al Inicio
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[12vw] md:text-[6vw] font-display font-bold leading-[0.85] tracking-tighter uppercase mb-6"
        >
          Diseño Gráfico<span style={{ color: lightBlue }}>.</span>
        </motion.h1>
      </div>

      <div className="px-6 md:px-12 lg:px-24 flex flex-col gap-20">
        {/* ========================================================================= */}
        {/* PROYECTO PRINCIPAL: UMAIVERSE — BRANDING INTEGRAL                         */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="w-full bg-[#141418] border border-[#F6F6F6]/10 rounded-3xl p-6 md:p-10 lg:p-12 flex flex-col gap-10 shadow-2xl"
        >
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#B0E0E6] block mb-2">
              Branding & Identidad Visual
            </span>
            <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-[#F6F6F6]">
              UmaiVerse — Canal de Streaming
            </h3>
          </div>

          {/* Banner Hero Portada */}
          <div className="w-full aspect-[16/9] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 relative group">
            {posterUmaiverse && (
              <img
                src={posterUmaiverse}
                alt="UmaiVerse Identidad Visual"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
              />
            )}
          </div>

          {/* Grilla: Descripción + Ficha Técnica */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <p className="text-[#F6F6F6]/75 text-base md:text-lg font-light leading-relaxed text-justify">
                Diseño integral del sistema de identidad visual para un canal de
                streaming universitario. Se definió la arquitectura visual
                completa: construcción del logotipo, selección y jerarquía
                tipográfica, paleta cromática de alto contraste pensada para
                pantallas y aplicaciones gráficas tanto estáticas como dinámicas
                (overlays, placas de transmisión y piezas de difusión en redes).
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6 bg-[#0E0E10]/60 p-6 md:p-8 rounded-2xl border border-[#F6F6F6]/10">
              <div className="divide-y divide-[#F6F6F6]/10 text-sm">
                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#F6F6F6]/50 font-medium">Cliente</span>
                  <span className="font-mono text-[#F6F6F6] text-right">
                    Proyecto Universitario
                  </span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#F6F6F6]/50 font-medium">Año</span>
                  <span className="font-mono text-[#F6F6F6]">2025</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#F6F6F6]/50 font-medium">Soporte</span>
                  <span className="font-mono text-[#B0E0E6] text-xs text-right">
                    Identidad & Streaming
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "Photoshop",
                  "Illustrator",
                  "Branding",
                  "Streaming UI",
                  "Dirección de Arte",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-[#1A2A44]/40 border border-[#B0E0E6]/20 rounded-full text-[11px] tracking-wider font-mono text-[#B0E0E6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* GALERÍA DEL RECORRIDO VISUAL (CARRUSEL HORIZONTAL) */}
          <div className="flex flex-col gap-6 pt-6 border-t border-[#F6F6F6]/10">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#B0E0E6] block mb-1">
                  Recorrido del Proyecto
                </span>
                <h4 className="text-xl md:text-2xl font-display font-bold text-[#F6F6F6]">
                  Sistema Visual y Aplicaciones en Pantalla
                </h4>
              </div>
            </div>

            <div className="relative w-full group pt-2">
              <button
                onClick={() => scrollUmaiverse("left")}
                aria-label="Ver anterior"
                className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 p-3 bg-[#0E0E10]/90 text-[#F6F6F6] hover:text-[#B0E0E6] hover:scale-110 rounded-full border border-[#F6F6F6]/20 shadow-2xl transition-all cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                onClick={() => scrollUmaiverse("right")}
                aria-label="Ver siguiente"
                className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 p-3 bg-[#0E0E10]/90 text-[#F6F6F6] hover:text-[#B0E0E6] hover:scale-110 rounded-full border border-[#F6F6F6]/20 shadow-2xl transition-all cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>

              <div
                id="umaiverse-carousel-container"
                className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar scroll-smooth"
              >
                {UMAIVERSE_GALLERY.map((item) => (
                  <div
                    key={item.id}
                    onClick={() =>
                      setSelectedPiece({
                        id: item.id,
                        title: item.title,
                        category: "UmaiVerse — Sistema Visual",
                        image: item.src,
                        tools: ["Branding", "Streaming UI"],
                      })
                    }
                    className="shrink-0 snap-start w-[320px] md:w-[480px] flex flex-col gap-3 group cursor-pointer"
                  >
                    <div className="w-full aspect-[16/9] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 relative shadow-md">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-[#0E0E10]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <div className="p-3 rounded-full bg-[#0E0E10]/80 text-[#B0E0E6] border border-[#B0E0E6]/30 shadow-lg">
                          <Maximize2 size={18} />
                        </div>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-[#F6F6F6]/60 pl-1 group-hover:text-[#B0E0E6] transition-colors">
                      — {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL / LIGHTBOX                                                         */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedPiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPiece(null)}
            className="fixed inset-0 z-50 bg-[#0E0E10]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] bg-[#141418] border border-[#F6F6F6]/10 rounded-2xl overflow-hidden flex flex-col cursor-default shadow-2xl"
            >
              <button
                onClick={() => setSelectedPiece(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#0E0E10]/80 text-[#F6F6F6] hover:text-[#B0E0E6] transition-colors cursor-pointer"
                aria-label="Cerrar vista previa"
              >
                <X size={18} />
              </button>

              <div className="overflow-auto flex items-center justify-center p-2 bg-[#0E0E10]">
                {selectedPiece.image ? (
                  <img
                    src={selectedPiece.image}
                    alt={selectedPiece.title}
                    className="max-h-[75vh] w-auto object-contain rounded-lg"
                  />
                ) : (
                  <div className="p-12 font-mono text-xs text-[#F6F6F6]/40">
                    Imagen no disponible
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#141418] border-t border-[#F6F6F6]/10">
                <div>
                  {selectedPiece.category && (
                    <span className="text-xs font-mono text-[#B0E0E6] uppercase tracking-wider block mb-1">
                      {selectedPiece.category}
                    </span>
                  )}
                  <h4 className="text-xl font-display font-bold text-[#F6F6F6]">
                    {selectedPiece.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(selectedPiece.tools) &&
                    selectedPiece.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-[#1A2A44]/40 border border-[#B0E0E6]/20 text-[11px] font-mono text-[#B0E0E6]"
                      >
                        {tool}
                      </span>
                    ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER NAVEGACIÓN */}
      <footer className="mt-32 px-6 md:px-12 lg:px-24 py-16 border-t border-[#F6F6F6]/10 bg-[#0E0E10]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B0E0E6] block mb-2">
              Explorar Portfolio
            </span>
            <p className="text-2xl md:text-3xl font-display font-bold">
              ¿Querés ver otros trabajos?
            </p>
          </div>

          <div className="flex flex-wrap gap-4 md:gap-6">
            <Link
              to="/uxui"
              className="px-6 py-3 rounded-full border border-[#F6F6F6]/15 hover:border-[#B0E0E6] hover:text-[#B0E0E6] transition-all text-xs font-mono uppercase tracking-wider"
            >
              UX / UI
            </Link>
            <Link
              to="/video"
              className="px-6 py-3 rounded-full border border-[#F6F6F6]/15 hover:border-[#B0E0E6] hover:text-[#B0E0E6] transition-all text-xs font-mono uppercase tracking-wider"
            >
              Edición de Video
            </Link>
            <Link
              to="/contenido-digital"
              className="px-6 py-3 rounded-full border border-[#F6F6F6]/15 hover:border-[#B0E0E6] hover:text-[#B0E0E6] transition-all text-xs font-mono uppercase tracking-wider"
            >
              Contenido Digital
            </Link>
          </div>
        </div>
      </footer>

      {/* BOTÓN VOLVER ARRIBA */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            aria-label="Volver arriba"
            className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-[#B0E0E6] text-[#0E0E10] shadow-2xl hover:bg-[#F6F6F6] hover:scale-110 transition-all border border-[#0E0E10]/20 cursor-pointer"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}