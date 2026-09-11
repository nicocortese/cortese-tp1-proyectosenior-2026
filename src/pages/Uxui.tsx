import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
} from "lucide-react";

//portadas
import imgTotem from "../assets/mockuptotem.jpg";
import imgOlympics from "../assets/oly.jpg";
import imgMymusicdesk from "../assets/mymusicdesk.png";

//carruseles
import totemWireframeBaja from "../assets/wireframeenbaja.jpg";
import totemMvp from "../assets/mvp.jpg";
import totemUser from "../assets/testeousuario.jpg";
import totemMorfologia from "../assets/morfologia.jpg";
import totemPaleta from "../assets/paleta.jpg";
import totemTipografia from "../assets/tipografia.jpg";
import olyApp from "../assets/jjooapp.png";
import olyIdentidad from "../assets/identidad.png";
import olyIdentidadDos from "../assets/identidad2.png";
import usosCorrectos from "../assets/usoscorrectos.png";
import olyPaleta from "../assets/paletaoly.png";
import olyTipografia from "../assets/tipografiaoly.png";
import myDiagnostico from "../assets/diagnostico.png";
import myValor from "../assets/propuestadevalor.png";
import myMatriz from "../assets/matrizdenorman.png";
import myModelo from "../assets/modelodenegocio.png";
import myDiseño from "../assets/sistemadediseño.png";
import myTipografia from "../assets/tipografia.png";
import myMockoup from "../assets/mockup.png";

interface UxuiProject {
  id: string;
  title: string;
  category: string;
  description: string;
  client: string;
  year: string;
  stack: string[];
  mainImage: string;
  processImages: string[];
  link?: string;
}

const UXUI_PROJECTS: UxuiProject[] = [
  {
    id: "mymusicdesk",
    title: "MyMusicDesk",
    category: "Rockola",
    description:
      "Diseño de interfaz y usabilidad para una rocola en la sala de estar de la Universidad Maimónides. El foco estuvo en resolver la interacción en pantalla mediante selección táctil para moverse, claridad en los estados del sistema y una sección para visibilizar artistas de la universidad.",
    client: "Universidad Maimónides",
    year: "2026",
    stack: [
      "Figma",
      "UX",
      "UI",
      "Arquitectura de Información",
      "UX Research",
      "Prototipado",
    ],
    mainImage: imgMymusicdesk,
    processImages: [
      myDiagnostico,
      myValor,
      myMatriz,
      myModelo,
      myDiseño,
      myTipografia,
      myMockoup,
    ],
    link: "https://www.figma.com/proto/XF40qUl2SrIovN4wEmif9L/Mapa-conceptual-rockola-Cortese---Motta?node-id=206-827&viewport=354%2C127%2C0.05&t=ZtK5lbfvNkDh2xjz-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=206%3A827&page-id=187%3A734",
  },

  {
    id: "totem",
    title: "Tótem Universitario",
    category: "Tótem interactivo",
    description:
      "Diseño de interfaz de tótem para docentes de la Universidad Maimónides. El proyecto se centró en la accesibilidad física y cognitiva del usuario mediante botones de gran formato con alto contraste, una tipografía legible en diferentes distancias y una arquitectura de navegación reducida y directa, optimizada para flujos ágiles de interacción estimados entre 1 y 2 minutos por docente antes de iniciar su clase.",
    client: "Universidad Maimónides",
    year: "2025",
    stack: [
      "Figma",
      "UI Design",
      "Accesibilidad",
      "UX",
      "Arquitectura de Información",
      "User Flow",
      "UX Research",
      "Prototipado",
    ],
    mainImage: imgTotem,
    processImages: [
      totemWireframeBaja,
      totemMvp,
      totemUser,
      totemMorfologia,
      totemPaleta,
      totemTipografia,
    ],
    link: "https://www.figma.com/proto/CtvOtjeBKGaJFSsvzVImAa/Viaje-de-usuario-Cortese?node-id=292-4&viewport=304%2C327%2C0.08&t=aj6yLcyrhVVx22iF-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=292%3A4&page-id=289%3A2",
  },
  {
    id: "olympics",
    title: "Olympichub",
    category: "App móvil",
    description:
      "Diseño de una aplicación de los Juegos Olímpicos centrada en facilitar la exploración de atletas y disciplinas mediante buscadores, perfiles individuales, información deportiva y un sistema de favoritos para personalizar la experiencia del usuario en vivo.",
    client: "Universidad Maimónides",
    year: "2024",
    stack: [
      "Figma",
      "Mobile UI",
      "UI",
      "UX",
      "UX Research",
      "Design System",
      "User Flow",
      "Prototipado",
    ],
    mainImage: imgOlympics,
    processImages: [
      olyApp,
      olyIdentidad,
      olyIdentidadDos,
      usosCorrectos,
      olyPaleta,
      olyTipografia,
    ],
    link: "https://www.figma.com/proto/SZR5VNR5f0XBPUtUM2I7Cd/Proyecto-app?node-id=961-780&p=f&viewport=-1916%2C-865%2C0.28&t=pOanZjXnkiGy3wMb-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=961%3A780&page-id=788%3A29",
  },
];

export default function Uxui() {
  const lightBlue = "#B0E0E6";
  const [showScrollTop, setShowScrollTop] = useState(false);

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
  const [currentIndices, setCurrentIndices] = useState<{
    [key: string]: number;
  }>({
    totem: 0,
    olympics: 0,
    mymusicdesk: 0,
  });

  const nextSlide = (id: string, total: number) => {
    setCurrentIndices((prev) => ({
      ...prev,
      [id]: prev[id] === total - 1 ? 0 : (prev[id] || 0) + 1,
    }));
  };

  const prevSlide = (id: string, total: number) => {
    setCurrentIndices((prev) => ({
      ...prev,
      [id]: prev[id] === 0 ? total - 1 : (prev[id] || 0) - 1,
    }));
  };

  const setSlide = (id: string, index: number) => {
    setCurrentIndices((prev) => ({
      ...prev,
      [id]: index,
    }));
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
          UX/UI Projects<span style={{ color: lightBlue }}>.</span>
        </motion.h1>
      </div>

      {/* LISTA DE PROYECTOS DIRECTA */}
      <div className="px-6 md:px-12 lg:px-24 flex flex-col gap-16 md:gap-24">
        {UXUI_PROJECTS.map((project) => {
          const currentIndex = currentIndices[project.id] || 0;
          const currentSlide = project.processImages[currentIndex];
          const isImage =
            currentSlide?.includes(".") || currentSlide?.startsWith("/");

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              className="w-full bg-[#141418] border border-[#F6F6F6]/10 rounded-3xl p-6 md:p-10 lg:p-12 flex flex-col gap-10 shadow-2xl"
            >
              {/* LAYOUT HEADER + BANNER HERO FULL + GRILLA INFERIOR */}
              <div className="flex flex-col gap-8 w-full">
                {/* 1. TÍTULO ARRIBA DE LA IMAGEN */}
                <div>
                  <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-[#F6F6F6]">
                    {project.title}
                  </h3>
                </div>

                {/* 2. BANNER HERO LLENO (sin padding y con object-cover) */}
                <div className="w-full aspect-[16/9] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 relative group flex items-center justify-center">
                  <img
                    src={project.mainImage}
                    alt={project.title}
                    className={`"w-full h-full ${project.id === "olympics" ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.01]`}
                  />
                </div>

                {/* 3. GRILLA INFERIOR (DESCRIPCIÓN A LA IZQ, METADATOS A LA DER) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
                  {/* Columna Izquierda: Descripción */}
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    <p className="text-[#F6F6F6]/75 text-base md:text-lg font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Columna Derecha: Tarjeta Ficha Técnica + Stack + CTA */}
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
                        <span className="text-[#F6F6F6]/50 font-medium">
                          Año
                        </span>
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

                    {/* Stack tags */}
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

                    {/* Botón Ver Prototipo */}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#B0E0E6] text-[#0E0E10] rounded-xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#F6F6F6] hover:scale-[1.01] transition-all cursor-pointer"
                      >
                        <span>Ver Prototipo</span>
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* SECCIÓN INFERIOR: PROCESO COMPACTA Y SIN CORTES */}
              <div className="w-full pt-10 border-t border-[#F6F6F6]/10">
                {/* Encabezado con margen inferior para no pisarse */}
                <div className="max-w-2xl mx-auto flex justify-between items-center mb-4 px-1">
                  <span className="text-xs font-bold font-mono tracking-[0.2em] uppercase text-[#F6F6F6]/40">
                    Galería de Proceso
                  </span>
                  <span className="text-xs font-mono text-[#B0E0E6] tracking-widest">
                    {currentIndex + 1} / {project.processImages.length}
                  </span>
                </div>

                {/* Contenedor compacto centrado */}
                <div className="relative w-full max-w-2xl mx-auto bg-[#0E0E10] border border-[#F6F6F6]/10 rounded-2xl overflow-hidden group shadow-lg">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentIndex}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="w-full flex items-center justify-center"
                    >
                      {isImage ? (
                        <img
                          src={currentSlide}
                          alt={`Proceso ${currentIndex + 1}`}
                          className="w-full h-auto block rounded-2xl"
                        />
                      ) : (
                        <div className="py-20 px-6 font-mono text-sm text-[#F6F6F6]/50 text-center">
                          [ {currentIndex + 1} / {project.processImages.length}{" "}
                          ]<br />
                          <br />
                          {currentSlide}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Flechas de navegación */}
                  <button
                    onClick={() =>
                      prevSlide(project.id, project.processImages.length)
                    }
                    aria-label="Anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#0E0E10]/80 text-[#F6F6F6] hover:text-[#B0E0E6] rounded-full opacity-0 group-hover:opacity-100 transition-all border border-[#F6F6F6]/10 cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() =>
                      nextSlide(project.id, project.processImages.length)
                    }
                    aria-label="Siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#0E0E10]/80 text-[#F6F6F6] hover:text-[#B0E0E6] rounded-full opacity-0 group-hover:opacity-100 transition-all border border-[#F6F6F6]/10 cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>

                  {/* Dots indicadores */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-[#0E0E10]/60 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    {project.processImages.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSlide(project.id, idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === currentIndex
                            ? "bg-[#B0E0E6] w-5"
                            : "bg-[#F6F6F6]/30 hover:bg-[#F6F6F6]/50 w-1.5"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      {/* FOOTER NAVEGACIÓN A OTRAS SECCIONES */}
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
              to="/contenido-digital"
              className="px-6 py-3 rounded-full border border-[#F6F6F6]/15 hover:border-[#B0E0E6] hover:text-[#B0E0E6] transition-all text-xs font-mono uppercase tracking-wider"
            >
              Contenido Digital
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
      {/* BOTÓN FLOTANTE VOLVER ARRIBA */}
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
