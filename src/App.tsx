import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import ProjectItem from "./ProjectItem";
import { ArrowDown, Menu, X } from "lucide-react";

import imguxui from "./assets/uxui.jpg";
import redessociales from "./assets/redessociales.jpg";
import disenografico from "./assets/disenografico.jpg";
import videos from "./assets/ediciondevideos.jpg";

const PROJECTS = [
  {
    id: 1,
    title: "Interfaces",
    category: "UX/UI DESIGN",
    image: imguxui,
    description:
      "Diseño de interfaces web y aplicaciones centradas en la experiencia de usuario y sistemas de diseño consistentes.",
    link: "https://www.behance.net/gallery/235228487/Proyecto-Totem-Universitario"
  },
  {
    id: 2,
    title: "Contenido Digital",
    category: "REDES SOCIALES",
    image: redessociales,
    description:
      "Creación de contenido integral, formatos cortos y estrategia visual para campañas de alcance y conversión.",
    link: "https://www.behance.net/gallery/212073785/Hotel-Real-Cafayate"
  },
  {
    id: 3,
    title: "Branding",
    category: "DISEÑO GRÁFICO",
    image: disenografico,
    description:
      "Desarrollo de identidad visual, ilustración y piezas visuales, junto con retoque fotográfico digital de alta precisión.",
    link: "https://www.behance.net/gallery/204552081/Posters-deportivos"
  },
  {
    id: 4,
    title: "Video & Motion",
    category: "EDICIÓN DE VIDEO",
    image: videos,
    description:
      "Postproducción audiovisual, motion graphics, sincronización y color grading para piezas dinámicas y narrativas.",
    link: "https://www.behance.net/gallery/234659489/Videos-Redes-Sociales"
  },
];

const ABOUT_COLUMNS = {
  DISEÑO: [
    "UX/UI / Interfaces",
    "Identidad Visual",
    "Diseño para Redes",
    "Contenido Digital",
    "Pósters",
    "Edición / Motion",
  ],
  HERRAMIENTAS: [
    "Figma",
    "Photoshop",
    "Illustrator",
    "Premiere Pro",
    "After Effects",
    "Maya 3D",
    "OBS Studio",
  ],
  HABILIDADES: [
    "Enfoque en el usuario",
    "Comunicación visual",
    "Adaptabilidad",
    "Organización",
    "Atención al detalle",
  ],
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const containerRef = useRef(null);

  // Definición de colores
  const darkBlue = "#1A2A44"; // Azul Marino
  const lightBlue = "#B0E0E6"; // Azul Claro (Celeste)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
  }, [isMenuOpen]);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      height: 32,
      width: 32,
    },
    project: {
      x: mousePosition.x - 60,
      y: mousePosition.y - 60,
      height: 120,
      width: 120,
      backgroundColor: "rgba(246, 246, 246, 0.15)",
    },
  };

  return (
    <div
      ref={containerRef}
      className="w-full relative bg-[#F6F6F6] text-[#0E0E10] selection:bg-[#B0E0E6]/30 selection:text-[#0E0E10]"
    >
      {/* CURSOR */}
      <motion.div
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
        className="fixed top-0 left-0 bg-[#F6F6F6] rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      />

      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-12 lg:px-24 py-8 z-[100] mix-blend-difference pointer-events-none">
        <span className="text-[#F6F6F6] font-display font-bold tracking-tight text-xl pointer-events-auto">
          N.CORTESE
        </span>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-[#F6F6F6] pointer-events-auto hover:text-[#B0E0E6] transition-colors"
        >
          {isMenuOpen ? (
            <X size={32} strokeWidth={1.5} />
          ) : (
            <Menu size={32} strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {/* MENU FULLSCREEN */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-[#0E0E10] z-40 flex flex-col justify-center items-start px-6 md:px-12 lg:px-24"
          >
            <div className="flex flex-col space-y-4 md:space-y-8 w-full pl-12 md:pl-32 lg:pl-48">
              {["Home", "Projects", "About", "Contact"].map((item, i) => (
                <motion.div key={item} className="overflow-hidden">
                  <motion.a
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      delay: 0.2 + i * 0.1,
                      duration: 0.8,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                    className="group block text-[#F6F6F6] text-[64px] md:text-[96px] lg:text-[120px] font-bold tracking-tighter leading-[0.85] uppercase"
                  >
                    <span className="inline-block transition-transform duration-500 group-hover:translate-x-8 group-hover:text-[#B0E0E6]">
                      {item}
                    </span>
                  </motion.a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <motion.section
        id="home"
        style={{ opacity: opacityHero, scale: scaleHero }}
        className="w-full min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-24 pb-12 relative"
      >
        <div className="space-y-4 mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#0E0E10]/40">
            Portfolio Visual — 2026
          </p>
          <h1 className="text-[#0E0E10] text-[16vw] md:text-[12vw] font-display font-bold tracking-tighter leading-[0.8] uppercase flex flex-col">
            <span>Nicolás</span>
            <span>
              Cortese<span style={{ color: darkBlue }}>.</span>
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-8">
            <p className="text-2xl md:text-4xl text-[#0E0E10]/80 font-display font-light leading-snug max-w-4xl">
              Diseñador Multimedia especializado en crear{" "}
              <span className="font-medium italic underline decoration-[#1A2A44]/40 underline-offset-8">
                experiencias digitales
              </span>{" "}
              con estética comunicacional.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <div className="flex items-center gap-4 text-[#0E0E10]/30 animate-bounce">
              <span className="text-xs uppercase font-bold tracking-[0.2em] [writing-mode:vertical-rl]">
                Scroll Down
              </span>
              <ArrowDown size={14} />
            </div>
          </div>
        </div>
      </motion.section>

      {/* TRANSICIÓN OSCURA */}
      <section className="w-full min-h-[60vh] bg-[#0E0E10] text-[#F6F6F6] flex items-center justify-center px-6 md:px-20 text-center py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-[-0.04em] italic leading-none max-w-5xl">
            "La necesidad de hacer un buen diseño es la misma que la necesidad de seguir viviendo."
            <span className="block mt-10 text-5xl tracking-wid">Harry Bertoia</span>
            <div 
              className="w-16 md:w-25 h-[2px] mt-12 md:mt-16 mx-auto rounded-full" 
              style={{ backgroundColor: lightBlue }} 
            />
          </h2>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="w-full bg-[#0E0E10] text-[#F6F6F6]">
        {PROJECTS.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            index={index}
            setCursorVariant={setCursorVariant}
          />
        ))}
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="w-full bg-[#F6F6F6] text-[#0E0E10] py-32 px-6 md:px-12 lg:px-24"
      >
        <div className="mb-12 max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#0E0E10] text-[60px] md:text-[100px] lg:text-[140px] font-bold font-display tracking-tighter leading-[0.85] uppercase mb-12"
          >
            DISEÑO FUNCIONAL
            <span style={{ color: darkBlue }}> .</span>
          </motion.h2>

          <div className="text-[18px] md:text-[24px] text-[#0E0E10]/70 font-light leading-relaxed max-w-3xl space-y-6">
            <p>
              Soy un Diseñador Multimedia enfocado en crear experiencias
              digitales claras y directas, eliminando el ruido visual para
              destacar lo esencial.
            </p>
            <p>
              Mi trabajo abarca desde la estructuración de interfaces (UX/UI) y
              el diseño de identidades visuales, hasta la creación integral de
              contenido y edición de video para redes sociales.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 border-t border-[#0E0E10]/10 pt-16">
          {Object.entries(ABOUT_COLUMNS).map(([title, items], i) => (
            <div key={title} className="space-y-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm" style={{ color: darkBlue }}>
                  0{i + 1}
                </span>
                <h4 className="text-xl md:text-2xl uppercase tracking-widest font-bold text-[#0E0E10]">
                  {title}
                </h4>
              </div>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item}
                    className="text-2xl md:text-4xl font-display font-medium tracking-tight text-[#0E0E10]/70 hover:text-[#0E0E10] transition-colors duration-300 cursor-default"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO & FOOTER */}
      <section
        id="contact"
        className="w-full min-h-screen bg-[#0E0E10] text-[#F6F6F6] flex flex-col justify-between px-6 md:px-12 lg:px-24 py-12 md:py-20"
      >
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[70px] md:text-[140px] font-bold font-display tracking-[-0.03em] leading-[0.8] uppercase"
          >
            Hablemos<span style={{ color: lightBlue }} className="italic">!</span>
          </motion.h2>

          <motion.a
            href="mailto:nicolascortese2004@gmail.com"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ color: lightBlue }}
            className="mt-8 md:mt-12 text-[24px] md:text-[48px] font-light font-body hover:opacity-80 transition-opacity inline-block w-max"
          >
            nicolascortese2004@gmail.com
          </motion.a>
        </div>

        <div className="w-full pt-8 border-t border-[#F6F6F6]/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 text-[10px] md:text-[12px] tracking-[0.2em] uppercase text-[#F6F6F6]/40 font-bold font-body">
          <p>© 2026 - NICOLÁS CORTESE</p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center">
            <span className="text-[#F6F6F6]/20">BUENOS AIRES, ARGENTINA</span>
            <span className="hidden md:inline text-[#F6F6F6]/20">|</span>
            <div className="flex flex-wrap gap-6 items-center">
              <a href="https://www.linkedin.com/in/nicolascortese/" target="_blank" rel="noopener noreferrer" className="hover:text-[#B0E0E6] transition-colors">LinkedIn</a>
              <a href="https://www.behance.net/nicolascortese2" target="_blank" rel="noopener noreferrer" className="hover:text-[#B0E0E6] transition-colors">Behance</a>
              <a href="https://www.instagram.com/nicoocortese/" target="_blank" rel="noopener noreferrer" className="hover:text-[#B0E0E6] transition-colors">Instagram</a>
              <a href="https://github.com/nicocortese" target="_blank" rel="noopener noreferrer" className="hover:text-[#B0E0E6] transition-colors">Github</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}