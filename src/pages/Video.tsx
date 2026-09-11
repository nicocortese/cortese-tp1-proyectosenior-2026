import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";

//reels
import guerradelemu from "../assets/reelguerradelemu.mp4";
import gatostubbs from "../assets/reelgatostubbs.mp4";
import chacadeco from "../assets/reelchacadeco.mp4";
import reel from "../assets/Reel.mp4";
import comida from "../assets/reelcomida.mp4";

//otros
import videoclip from "../assets/Videoclipmejorado.mp4"
import publicidad from "../assets/publicidad.mp4";
import postervideoclip from "../assets/postervideoclip.png";
import posterpublicidad from "../assets/posterpublicidad.png";

interface ReelItem {
  id: string;
  videoSrc: string;
  poster?: string;
}

const ReelCard = ({ reel }: { reel: ReelItem }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };
  return (
    <div
      onClick={togglePlay}
      onMouseEnter={() => {
        if (videoRef.current && !isPlaying) {
          videoRef.current.play().catch(() => {});
          setIsPlaying(true);
        }
      }}
      onMouseLeave={() => {
        if (videoRef.current && isPlaying) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }}
      className="relative shrink-0 snap-start w-[200px] md:w-[240px] aspect-[9/16] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 group cursor-pointer shadow-lg"
    >
      <video
        ref={videoRef}
        src={reel.videoSrc}
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      />

      {/* Overlay individual para cada tarjeta (sin el sombreado negro invasivo) */}
      <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 pointer-events-none">
        {/* Botón de mute arriba a la derecha */}
        <div className="flex justify-end">
          <button
            onClick={toggleMute}
            aria-label="Silenciar o activar sonido"
            className="p-2 rounded-full bg-[#0E0E10]/80 text-[#F6F6F6] hover:text-[#B0E0E6] transition-colors pointer-events-auto shadow-md"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>

        {/* Info y botón de play abajo */}
        <div className="flex justify-end w-full">
          <div className="p-2.5 rounded-full bg-[#B0E0E6] text-[#0E0E10] shadow-md transition-transform duration-200 group-hover:scale-105">
            {isPlaying ? (
              <Pause size={15} fill="#0E0E10" />
            ) : (
              <Play size={15} fill="#0E0E10" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const REELS_DATA: ReelItem[] = [
  {
    id: "reel-1",
    videoSrc: guerradelemu,
  },
  {
    id: "reel-2",
    videoSrc: gatostubbs,
  },
  {
    id: "reel-3",
    videoSrc: chacadeco,
  },
  {
    id: "reel-4",
    videoSrc: reel,
  },
  {
    id: "reel-5",
    videoSrc: comida,
  },
];

interface MainVideoProject {
  id: string;
  title: string;
  category: string;
  description: string;
  client: string;
  year: string;
  stack: string[];
  videoSrc: string;
  poster?: string;
}

const MAIN_VIDEO_PROJECTS: MainVideoProject[] = [
  {
    id: "videoclip",
    title: "Sesión Musical / Videoclip",
    category: "Videoclip & Sesión Musical",
    description:
      "Edición y postproducción para el videoclip oficial de una artista emergente independiente. Si bien formé parte de todo el proceso de montaje y ensamble visual de la pieza, mi foco principal estuvo en el tratamiento de colorimetría y color grading, buscando consolidar una atmósfera visual envolvente y cinematográfica acorde a la narrativa estética del tema musical.",
    client: "Producción Independiente",
    year: "2024",
    stack: [
      "Premiere Pro",
      "Color Grading",
      "Colorimetría",
      "Edición Rítmica",
      "Montaje",
      "Narrativa visual",
    ],
    videoSrc: videoclip,
    poster: postervideoclip,
  },
  {
    id: "publicidad",
    title: "Spot Publicitario",
    category: "Comercial",
    description:
      "Montaje y postproducción completa para spot publicitario institucional y comercial. Mi trabajo se centró en la curaduría y descarte de todo el material grabado, definiendo la estructura narrativa y el ritmo de corte de cada escena para construir una pieza ágil, contundente y alineada a los objetivos comunicacionales de la campaña.",
    client: "Universidad Maimónides - Rappi x Red de Blibliotecas CABA",
    year: "2024",
    stack: ["Premiere Pro", "Composición", "Publicidad", "Ritmo Narrativo"],
    videoSrc: publicidad,
    poster: posterpublicidad,
  },
];

export default function Video() {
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

  const scrollReels = (direction: "left" | "right") => {
    const container = document.getElementById("reels-scroll-container");
    if (container) {
      const scrollAmount = 300;
      const maxScroll = container.scrollWidth - container.clientWidth;

      if (direction === "right") {
        // Si ya llegó al final (o a menos de 20px del borde), vuelve al inicio
        if (container.scrollLeft >= maxScroll - 20) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      } else {
        // Si toca la flecha izquierda estando en el primero, salta al último
        if (container.scrollLeft <= 20) {
          container.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
          container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        }
      }
    }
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
          Edición de Video<span style={{ color: lightBlue }}>.</span>
        </motion.h1>
      </div>

      <div className="px-6 md:px-12 lg:px-24 flex flex-col gap-20 md:gap-32">
        {/* ========================================================================= */}
        {/* BLOQUE SUPERIOR: REELS & FORMATOS CORTOS (VERTICAL 9:16)                  */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="w-full bg-[#141418] border border-[#F6F6F6]/10 rounded-3xl p-6 md:p-10 lg:p-12 flex flex-col gap-8 shadow-2xl"
        >
          {/* Encabezado del bloque Reels */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#B0E0E6] block mb-2">
                Formatos Verticales
              </span>
              <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-[#F6F6F6]">
                Reels & Contenido Dinámico
              </h3>
            </div>
            <p className="text-[#F6F6F6]/60 text-sm md:text-base max-w-md font-light">
              Edición y montaje de videos cortos para redes sociales, pensados
              para retener a la audiencia desde el primer segundo mediante
              cortes rítmicos, dinamismo visual y diseño sonoro.
            </p>
          </div>

          {/* Carrusel horizontal de Reels */}
          <div className="relative w-full group pt-4">
            {/* Flecha Izquierda */}
            <button
              onClick={() => scrollReels("left")}
              aria-label="Ver anteriores"
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-30 p-3 bg-[#0E0E10]/90 text-[#F6F6F6] hover:text-[#B0E0E6] hover:scale-110 rounded-full border border-[#F6F6F6]/20 shadow-2xl transition-all cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Flecha Derecha */}
            <button
              onClick={() => scrollReels("right")}
              aria-label="Ver siguientes"
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-30 p-3 bg-[#0E0E10]/90 text-[#F6F6F6] hover:text-[#B0E0E6] hover:scale-110 rounded-full border border-[#F6F6F6]/20 shadow-2xl transition-all cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>

            <div
              id="reels-scroll-container"
              className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar scroll-smooth"
            >
              {REELS_DATA.map((reel) => (
                <ReelCard key={reel.id} reel={reel} />
              ))}
            </div>
          </div>

          {/* Stack tags de Reels */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F6F6F6]/10">
            {[
              "Premiere Pro",
              "After Effects",
              "CapCut",
              "Reels",
              "Redes Sociales",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-[#1A2A44]/40 border border-[#B0E0E6]/20 rounded-full text-[11px] tracking-wider font-mono text-[#B0E0E6]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* BLOQUE INFERIOR: VIDEOCLIP Y SPOT PUBLICITARIO (HORIZONTALES 16:9)        */}
        {/* ========================================================================= */}
        {MAIN_VIDEO_PROJECTS.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="w-full bg-[#141418] border border-[#F6F6F6]/10 rounded-3xl p-6 md:p-10 lg:p-12 flex flex-col gap-10 shadow-2xl"
          >
            {/* 1. TÍTULO */}
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#B0E0E6] block mb-2">
                Formato horizontal
              </span>
              <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-[#F6F6F6]">
                {project.title}
              </h3>
            </div>

            {/* 2. BANNER DE PORTADA (ARRIBA) */}
            {project.poster && (
              <div className="w-full aspect-[16/9] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 relative group">
                <img
                  src={project.poster}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            )}

            {/* 3. GRILLA CENTRAL (DESCRIPCIÓN + FICHA TÉCNICA) */}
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
              </div>
            </div>

            {/* 4. REPRODUCTOR DE VIDEO A ANCHO COMPLETO */}
            <div className="w-full aspect-[16/9] bg-[#0E0E10] rounded-2xl overflow-hidden border border-[#F6F6F6]/10 relative shadow-2xl">
              <video
                src={project.videoSrc}
                controls
                preload="none"
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        ))}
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
