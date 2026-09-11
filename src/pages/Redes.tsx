import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import paseoLogo from "../assets/logopaseoguemes.jpg";
import realLogo from "../assets/logocafayate.png";
//publis pgh
import promobancos from "../assets/Promocióntodoslosbancos.jpg";
import promomayo from "../assets/promomayo.png";
import promoestadia from "../assets/Promoestadia.png";
import promomarzo from "../assets/promomarzo.png";
//stories pgh
import storyDesfile from "../assets/storydesfile.png";
import story48 from "../assets/story48.jpg";
import story118 from "../assets/story118.jpg";
import story218 from "../assets/story218.jpg";
import story771 from "../assets/story771.jpg";
import story772 from "../assets/story772.jpg";
import story773 from "../assets/story773.jpg";
import carrusel1 from "../assets/carrusel1.jpg";
import carrusel2 from "../assets/carrusel2.jpg";
import carrusel3 from "../assets/carrusel3.jpg";
import carrusel4 from "../assets/carrusel4.jpg";
import story39 from "../assets/Story39.jpg";
import story55 from "../assets/story55.png";
//publis hrc
import publi177 from "../assets/publi177.jpg";
import carru771 from "../assets/carrusel771.jpg";
import carru772 from "../assets/carrusel772.jpg";
import carru773 from "../assets/carrusel773.jpg";
//stories hrc
import story107 from "../assets/story107.jpg";
import story2171 from "../assets/story2171.jpg";
import story2172 from "../assets/story2172.jpg";
import story2173 from "../assets/story2173.jpg";
import story2174 from "../assets/story2174.jpg";
import story481 from "../assets/story481.jpg";
import story482 from "../assets/story482.jpg";
import story483 from "../assets/story483.jpg";
import promoagosto from "../assets/promoagosto.jpg";
import story19 from "../assets/story19.jpg";
import storie39 from "../assets/storie39hrc.jpg";
import story89 from "../assets/story89.jpg";

interface RedesProject {
  id: string;
  title: string;
  category: string;
  description: string;
  client: string;
  year: string;
  stack: string[];
  mainImage: string;
  postsGallery: string[];
  storiesGallery: string[];
  link?: string;
}

const REDES_PROJECTS: RedesProject[] = [
  {
    id: "paseoguemes",
    title: "Paseo Güemes Hotel",
    category: "Instagram & Facebook",
    description:
      "Desarrollo desde cero de toda la línea gráfica para redes sociales, construyendo la identidad visual en base a los colores, la tipografía y el logotipo del hotel. Diseño de las publicaciones e historias, integrando piezas promocionales pensadas para impulsar las ventas y posicionar al hotel como el lugar ideal para hospedarse al visitar Salta, manteniendo un estilo visual atractivo y coherente en cada pieza.",
    client: "Paseo Güemes Hotel",
    year: "2026",
    stack: [
      "Diseño Gráfico",
      "Creación de Contenido",
      "Identidad Visual",
      "Social Media",
      "Piezas Promocionales",
      "Diseño Estratégico",
    ],
    mainImage: paseoLogo,
    postsGallery: [promobancos, promomayo, promoestadia, promomarzo],
    storiesGallery: [
      storyDesfile,
      story48,
      story118,
      story218,
      story771,
      story772,
      story773,
      carrusel1,
      carrusel2,
      carrusel3,
      carrusel4,
      story39,
      story55,
    ],
    link: "https://www.instagram.com/paseoguemeshotel/",
  },
  {
    id: "realcafayate",
    title: "Hotel Real Cafayate",
    category: "Instagram & Facebook",
    description:
      "Diseño y evolución visual del contenido norteño, trabajando sobre una identidad gráfica preexistente. Tomé como base la paleta y el branding establecido del hotel para diseñar publicaciones, historias y piezas promocionales, renovando el estilo visual de las campañas para lograr piezas más atractivas, modernas y alineadas a los objetivos comerciales.",
    client: "Hotel Real Cafayate",
    year: "2024 - 2026",
    stack: [
      "Diseño Gráfico",
      "Creación de Contenido",
      "Social Media",
      "Diseño Estratégico",
    ],
    mainImage: realLogo,
    postsGallery: [publi177, carru771, carru772, carru773],
    storiesGallery: [
      story107,
      story2171,
      story2172,
      story2173,
      story2174,
      story481,
      story482,
      story483,
      promoagosto,
      story19,
      storie39,
      story89,
    ],
    link: "https://www.instagram.com/hotelrealcafayate/",
  },
];

export default function Redes() {
  const lightBlue = "#B0E0E6";
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeTabs, setActiveTabs] = useState<{
    [key: string]: "posts" | "stories";
  }>({
    paseoguemes: "posts",
    realcafayate: "posts",
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollContainer = (id: string, direction: "left" | "right") => {
    const container = document.getElementById(`scroll-container-${id}`);
    if (container) {
      const scrollAmount = 320;
      const maxScroll = container.scrollWidth - container.clientWidth;

      if (direction === "right") {
        if (container.scrollLeft >= maxScroll - 10) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      } else {
        if (container.scrollLeft <= 10) {
          container.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
          container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        }
      }
    }
  };

  const toggleTab = (projectId: string, tab: "posts" | "stories") => {
    setActiveTabs((prev) => ({ ...prev, [projectId]: tab }));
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
          Contenido Digital<span style={{ color: lightBlue }}>.</span>
        </motion.h1>
      </div>

      {/* LISTA DE PROYECTOS */}
      <div className="px-6 md:px-12 lg:px-24 flex flex-col gap-16 md:gap-24">
        {REDES_PROJECTS.map((project) => {
          const currentTab = activeTabs[project.id] || "posts";

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              className="w-full bg-[#141418] border border-[#F6F6F6]/10 rounded-3xl p-6 md:p-10 lg:p-12 flex flex-col gap-10 shadow-2xl"
            >
              {/* 1. TÍTULO */}
              <div>
                <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-[#F6F6F6]">
                  {project.title}
                </h3>
              </div>

              {/* 2. BANNER HERO COVER */}
              <div className="w-full aspect-[16/9] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 relative group flex items-center justify-center">
                {typeof project.mainImage === "string" && project.mainImage ? (
                  <img
                    src={project.mainImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                ) : (
                  <div className="font-mono text-sm text-[#F6F6F6]/30 uppercase tracking-widest">
                    [{project.title} Hero Cover]
                  </div>
                )}
              </div>

              {/* 3. GRILLA DESCRIPCIÓN + FICHA TÉCNICA */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <p className="text-[#F6F6F6]/75 text-base md:text-lg font-light leading-relaxed text-justify">
                    {project.description}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-6 bg-[#0E0E10]/60 p-6 md:p-8 rounded-2xl border border-[#F6F6F6]/10">
                  <div className="divide-y divide-[#F6F6F6]/10 text-sm">
                    <div className="flex justify-between items-center py-2.5">
                      <span className="text-[#F6F6F6]/50 font-medium">
                        Cliente
                      </span>
                      <span className="font-mono text-[#F6F6F6] text-right">
                        {project.client}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2.5">
                      <span className="text-[#F6F6F6]/50 font-medium">Año</span>
                      <span className="font-mono text-[#F6F6F6]">
                        {project.year}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2.5">
                      <span className="text-[#F6F6F6]/50 font-medium">
                        Soporte
                      </span>
                      <span className="font-mono text-[#B0E0E6] text-xs text-right">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#1A2A44]/40 border border-[#B0E0E6]/20 rounded-full text-[11px] tracking-wider font-mono text-[#B0E0E6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#B0E0E6] text-[#0E0E10] rounded-xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#F6F6F6] hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      <span>Ver en Instagram</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>

              {/* 4. GALERÍA NATIVA SOCIAL MEDIA (CON TABS Y SCROLL MULTI-ITEM) */}
              <div className="w-full pt-10 border-t border-[#F6F6F6]/10">
                {/* Selector de pestañas */}
                <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#F6F6F6]/10">
                  <span className="text-xs font-bold font-mono tracking-[0.2em] uppercase text-[#F6F6F6]/40">
                    Feed & Campañas
                  </span>
                  <div className="flex gap-2 bg-[#0E0E10] p-1 rounded-xl border border-[#F6F6F6]/10">
                    <button
                      onClick={() => toggleTab(project.id, "posts")}
                      className={`px-4 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                        currentTab === "posts"
                          ? "bg-[#B0E0E6] text-[#0E0E10] font-bold"
                          : "text-[#F6F6F6]/50 hover:text-[#F6F6F6]"
                      }`}
                    >
                      Posteos
                    </button>
                    <button
                      onClick={() => toggleTab(project.id, "stories")}
                      className={`px-4 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                        currentTab === "stories"
                          ? "bg-[#B0E0E6] text-[#0E0E10] font-bold"
                          : "text-[#F6F6F6]/50 hover:text-[#F6F6F6]"
                      }`}
                    >
                      Historias
                    </button>
                  </div>
                </div>

                {/* Contenedor del carrusel scrolleable */}
                {/* Contenedor del carrusel scrolleable con flechas adentro */}
                <div className="relative w-full group">
                  {/* Flecha Izquierda */}
                  <button
                    onClick={() => scrollContainer(project.id, "left")}
                    aria-label="Ver anteriores"
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-3 bg-[#0E0E10]/90 text-[#F6F6F6] hover:text-[#B0E0E6] hover:scale-110 rounded-full border border-[#F6F6F6]/20 shadow-2xl transition-all cursor-pointer"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  {/* Flecha Derecha */}
                  <button
                    onClick={() => scrollContainer(project.id, "right")}
                    aria-label="Ver siguientes"
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-3 bg-[#0E0E10]/90 text-[#F6F6F6] hover:text-[#B0E0E6] hover:scale-110 rounded-full border border-[#F6F6F6]/20 shadow-2xl transition-all cursor-pointer"
                  >
                    <ChevronRight size={22} />
                  </button>

                  <AnimatePresence mode="wait">
                    {currentTab === "posts" ? (
                      <motion.div
                        key="posts"
                        id={`scroll-container-${project.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        onWheel={(e) => {
                          const container = e.currentTarget;
                          container.scrollLeft += e.deltaY;
                        }}
                        className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory hide-scrollbar scroll-smooth"
                      >
                        {project.postsGallery.map((item, idx) => (
                          <div
                            key={idx}
                            className="shrink-0 snap-start w-[240px] md:w-[280px] aspect-[4/5] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 flex items-center justify-center group/item shadow-md"
                          >
                            {item.includes(".") ? (
                              <img
                                src={item}
                                alt={`Post ${idx + 1}`}
                                className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <div className="font-mono text-xs text-[#F6F6F6]/30 text-center px-4">
                                [{item}]
                              </div>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="stories"
                        id={`scroll-container-${project.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        onWheel={(e) => {
                          const container = e.currentTarget;
                          container.scrollLeft += e.deltaY;
                        }}
                        className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory hide-scrollbar scroll-smooth"
                      >
                        {project.storiesGallery.map((item, idx) => (
                          <div
                            key={idx}
                            className="shrink-0 snap-start w-[180px] md:w-[220px] aspect-[9/16] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 flex items-center justify-center group/item shadow-md"
                          >
                            {item.includes(".") ? (
                              <img
                                src={item}
                                alt={`Story ${idx + 1}`}
                                className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <div className="font-mono text-xs text-[#F6F6F6]/30 text-center px-4">
                                [{item}]
                              </div>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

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
              to="/diseno-grafico"
              className="px-6 py-3 rounded-full border border-[#F6F6F6]/15 hover:border-[#B0E0E6] hover:text-[#B0E0E6] transition-all text-xs font-mono uppercase tracking-wider"
            >
              Diseño Gráfico
            </Link>
            <Link
              to="/edicion-video"
              className="px-6 py-3 rounded-full border border-[#F6F6F6]/15 hover:border-[#B0E0E6] hover:text-[#B0E0E6] transition-all text-xs font-mono uppercase tracking-wider"
            >
              Edición de Video
            </Link>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE */}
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
