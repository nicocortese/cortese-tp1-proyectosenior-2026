import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";

// ==========================================
// TUS FOTOS Y ASSETS
// ==========================================
import fotoPerfil from "../assets/fotoPerfil.jpg";

// Mockups o portadas de cada disciplina
import coverUxUi from "../assets/mymusicdesk.png";
import coverRedes from "../assets/logocafayate.png";
import coverVideo from "../assets/postervideoclip.png";
import coverDiseno from "../assets/posterumaiverse.jpg";

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location?: string;
  achievements: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2025 — 2026",
    role: "Editor de Imágenes - Colaborador en Entrenamiento de IA",
    company: "Wirestock",
    location: "Remoto",
    achievements: [
      "Edité y optimicé activos visuales mediante herramientas de Adobe e IA generativa (Firefly, Photoshop), cumpliendo estándares de calidad comercial.",
      "Diseñé prompts estructurados y documentación técnica mediante LLMs (ChatGPT, Claude) para el entrenamiento de modelos de imagen.",
      "Aseguré la consistencia visual y técnica de los archivos, garantizando fidelidad gráfica y validez para plataformas internacionales.",
    ],
  },
  {
    period: "2024 — 2026",
    role: "Diseñador Multimedia",
    company: "Independiente",
    location: "Buenos Aires, AR",
    achievements: [
      "Diseño y prototipado de interfaces UX/UI en Figma enfocadas en usabilidad y sistemas de diseño escalables.",
      "Postproducción y montaje de piezas de video: formatos verticales (Reels) con foco en retención.",
      "Creación de identidades visuales, afiches tipográficos y composiciones fotográficas.",
    ],
  },
  {
    period: "2025",
    role: "Ayudante de Cátedra",
    company: "Universidad Maimónides",
    location: "Buenos Aires, AR",
    achievements: [
      "Brindé capacitación técnica y seguimiento práctico a alumnos en diseño digital e interfaces con Figma, Illustrator y Photoshop.",
      "Evalué entregas académicas brindando feedback de diseño enfocado en usabilidad, jerarquía visual y arquitectura de la información.",
      "Asistí a la cátedra en las dinámicas de las clases y soporte continuo en proyectos multimedia.",
    ],
  },
  {
    period: "2024 — 2025",
    role: "Diseñador Multimedia - Community Manager",
    company: "Hotel Real Cafayate",
    location: "Salta / Remoto",
    achievements: [
      "Incrementé un 25,81% el alcance y la comunidad de la marca a través del diseño de un sistema visual coherente y piezas atractivas.",
      "Desarrollé piezas audiovisuales y estáticas semanales (Reels, Stories y anuncios) optimizadas para engagement y captación de clientes.",
      "Centralicé la planificación y los flujos de trabajo de diseño utilizando Notion y Excel.",
    ],
  },
  {
    period: "2020 — 2023",
    role: "Creación de Contenido - Redacción",
    company: "Chacadeco - DeportesAlTaco",
    location: "Buenos Aires, AR",
    achievements: [
      "Filmé y edité piezas de video para canales digitales y pauta publicitaria, cuidando el ritmo narrativo y la estética visual.",
      "Redacté contenidos periodísticos y copys estructurados para web y redes, orientados a maximizar la retención de la audiencia.",
    ],
  },
];

interface DisciplineItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  route: string;
  image?: string;
}

const DISCIPLINES: DisciplineItem[] = [
  {
    id: "ux-ui",
    number: "01",
    title: "UX / UI Design",
    category: "Interfaces & Prototipado",
    description:
      "Diseño de productos digitales, wireframing interactivo, sistemas de diseño escalables y flujos de usuario optimizados para conversión.",
    tags: [
      "Figma",
      "Experiencia de Usuario",
      "Design Systems",
      "Wireframing",
      "User Research",
      "Prototipado",
    ],
    route: "/uxui",
    image: coverUxUi,
  },
  {
    id: "contenido-digital",
    number: "02",
    title: "Contenido Digital",
    category: "Social Media & Campañas",
    description:
      "Estrategia de comunicación visual y producción de contenido integral orientado a identidad de marca, hotelería y gastronomía.",
    tags: [
      "Social Media",
      "Instagram",
      "Facebook",
      "Estrategia",
      "Campañas",
      "Identidad",
    ],
    route: "/contenido-digital",
    image: coverRedes,
  },
  {
    id: "video",
    number: "03",
    title: "Edición de Video",
    category: "Reels y Formatos Publicitarios",
    description:
      "Montaje de reels de alto impacto para retención en redes, videoclips musicales con tratamiento de colorimetría y spots comerciales.",
    tags: [
      "Premiere Pro",
      "Color Grading",
      "Reels 9:16",
      "Producciones",
      "Montaje",
    ],
    route: "/video",
    image: coverVideo,
  },
  {
    id: "diseno-grafico",
    number: "04",
    title: "Diseño Gráfico",
    category: "Branding & Composición",
    description:
      "Sistemas de identidad visual integral para canales de streaming (UmaiVerse), series de afiches deportivos y fotocomposición hiperrealista.",
    tags: ["Photoshop", "Illustrator", "Branding", "Posters", "Composición"],
    route: "/diseno-grafico",
    image: coverDiseno,
  },
];

const MARQUEE_ITEMS = [
  "UX / UI DESIGN",
  "•",
  "GRAPHIC DESIGN",
  "•",
  "SOCIAL MEDIA",
  "•",
  "FRONTEND",
  "•",
  "PHOTOSHOP",
  "•",
  "FIGMA",
  "•",
  "PREMIERE PRO",
  "•",
  "ILLUSTRATOR",
  "•",
  "CAPCUT",
  "•",
  "AFTER EFFECTS",
  "•",
  "VISUAL STUDIO CODE",
  "•",
  "HTML",
  "•",
  "CSS",
  "•",
  "REACT",
  "•",
];

export default function Home() {
  const lightBlue = "#B0E0E6";

  return (
    <div className="w-full min-h-screen bg-[#0E0E10] text-[#F6F6F6] font-body selection:bg-[#B0E0E6]/30 overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. NAVBAR SUPERIOR FIJO                                                   */}
      {/* ========================================================================= */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0E0E10]/80 backdrop-blur-md border-b border-[#F6F6F6]/10 px-6 md:px-12 lg:px-24 py-5 flex items-center justify-between">
        <a
          href="#home"
          className="text-xl font-display font-bold tracking-tight uppercase"
        >
          N.CORTESE<span style={{ color: lightBlue }}>.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase text-[#F6F6F6]/60">
          <a
            href="#experiencia"
            className="hover:text-[#B0E0E6] transition-colors"
          >
            Experiencia Laboral
          </a>
          <a
            href="#disciplinas"
            className="hover:text-[#B0E0E6] transition-colors"
          >
            Proyectos
          </a>
          <a
            href="#sobre-mi"
            className="hover:text-[#B0E0E6] transition-colors"
          >
            Sobre Mí
          </a>
        </div>

        <a
          href="#contacto"
          className="px-5 py-2 rounded-full border border-[#B0E0E6]/40 text-[#B0E0E6] hover:bg-[#B0E0E6] hover:text-[#0E0E10] transition-all font-mono text-xs uppercase tracking-wider font-bold shadow-md"
        >
          Hablemos
        </a>
      </nav>

      {/* ========================================================================= */}
      {/* 2. HERO PRINCIPAL CON FOTO                                               */}
      {/* ========================================================================= */}
      <section
        id="home"
        className="px-6 md:px-12 lg:px-24 pt-32 md:pt-44 pb-16 md:pb-24 border-b border-[#F6F6F6]/10 flex flex-col justify-center min-h-[90vh]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Textos y llamadas a la acción */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#141418] border border-[#B0E0E6]/20 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#B0E0E6] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B0E0E6]">
                Diseñador Multimedia & UX/UI
              </span>
            </div>

            <h1 className="text-[40px] md:text-[64px] lg:text-[88px] font-display font-bold leading-[0.95] tracking-tight uppercase">
              Bienvenid@, soy <br />
              Nicolás Cortese<span style={{ color: lightBlue }}>.</span>
            </h1>

            <p className="text-[#F6F6F6]/75 text-base md:text-xl font-light leading-relaxed max-w-xl">
              Soy un Diseñador Multimedia apasionado por construir identidades
              que transmitan lo que quieren comunicar las personas. Siempre digo
              que mi foco es muy amplio y es algo que me gusta, desde darle
              dinamismo a una historia en video o crear un sistema gráfico,
              hasta diseñar experiencias digitales intuitivas y llevarlas al
              código.
            </p>

            {/* Redes Sociales & Plataformas */}
            <div className="flex items-center gap-4 pt-4 text-[#F6F6F6]/60">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/nicolascortese/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#141418] hover:text-[#B0E0E6] hover:scale-110 transition-all border border-[#F6F6F6]/10"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/nicoocortese/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#141418] hover:text-[#B0E0E6] hover:scale-110 transition-all border border-[#F6F6F6]/10"
                aria-label="Instagram"
              >
                <svg
                  className="w-6 h-6 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* Behance */}
              <a
                href="https://www.behance.net/nicolascortese2"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#141418] hover:text-[#B0E0E6] hover:scale-110 transition-all border border-[#F6F6F6]/10"
                aria-label="Behance"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.003 0-5.5-2.257-5.5-5.5 0-3.085 2.39-5.5 5.348-5.5 3.255 0 4.887 2.321 4.754 5.372h-7.602c.088 1.636 1.259 2.736 2.78 2.736 1.488 0 2.259-.728 2.56-1.508l2.386.9zm-4.726-5.5c-1.293 0-2.235.856-2.378 2.128h4.695c-.092-1.206-.948-2.128-2.317-2.128zm-11-2.5h-3v-4h3c1.099 0 2 .897 2 2s-.901 2-2 2zm.5 8h-3.5v-5h3.5c1.378 0 2.5 1.121 2.5 2.5s-1.122 2.5-2.5 2.5zm-5.5-13v16h6c2.481 0 4.5-2.019 4.5-4.5 0-1.464-.707-2.766-1.797-3.578 1.09-.812 1.797-2.114 1.797-3.578 0-2.481-2.019-4.344-4.5-4.344h-6z" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/nicocortese"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#141418] hover:text-[#B0E0E6] hover:scale-110 transition-all border border-[#F6F6F6]/10"
                aria-label="GitHub"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>

              {/* Vercel */}
              <a
                href="https://vercel.com/nicorteses-projects"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#141418] hover:text-[#B0E0E6] hover:scale-110 transition-all border border-[#F6F6F6]/10"
                aria-label="Vercel"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M24 22.525H0l12-21.05 12 21.05z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Tarjeta de foto con glow celeste */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden bg-[#141418] border border-[#F6F6F6]/10 shadow-2xl group">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#B0E0E6]/15 rounded-full blur-3xl pointer-events-none" />

              <img
                src={fotoPerfil}
                alt="Nicolás Cortese"
                className="w-full h-full object-cover contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0E0E10]/80 backdrop-blur-md border border-[#F6F6F6]/10 flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono text-[#B0E0E6] uppercase tracking-wider block">
                    Ubicación
                  </span>
                  <p className="text-sm font-display font-bold">
                    Buenos Aires, AR
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. MARQUEE INFINITO                                                       */}
      {/* ========================================================================= */}
      <div className="w-full py-6 bg-[#141418] border-b border-[#F6F6F6]/10 overflow-hidden flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          }}
          className="flex items-center gap-8 font-mono text-xs md:text-sm font-bold tracking-[0.25em] text-[#F6F6F6]/60 shrink-0"
        >
          {MARQUEE_ITEMS.concat(MARQUEE_ITEMS).map((item, idx) => (
            <span
              key={idx}
              className={
                item === "•"
                  ? "text-[#B0E0E6]"
                  : "hover:text-[#B0E0E6] transition-colors"
              }
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ========================================================================= */}
      {/* SECCIÓN EXPERIENCIA & TRAYECTORIA                                         */}
      {/* ========================================================================= */}
      <section
        id="experiencia"
        className="px-6 md:px-12 lg:px-24 py-20 md:py-32 border-b border-[#F6F6F6]/10 bg-[#0E0E10]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
          <div>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight">
              Experiencia Laboral<span style={{ color: lightBlue }}>.</span>
            </h2>
          </div>
        </div>

        <div className="flex flex-col divide-y divide-[#F6F6F6]/10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start group hover:bg-[#141418]/50 -mx-4 px-4 md:-mx-8 md:px-8 rounded-2xl transition-all duration-300"
            >
              {/* Periodo y Empresa */}
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <span className="text-xs font-mono font-bold text-[#B0E0E6] uppercase tracking-wider">
                  {exp.period}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-bold text-[#F6F6F6] group-hover:text-[#B0E0E6] transition-colors">
                  {exp.company}
                </h3>
                {exp.location && (
                  <span className="text-xs font-mono text-[#F6F6F6]/40 uppercase tracking-widest">
                    {exp.location}
                  </span>
                )}
              </div>

              {/* Rol, Puntos Clave y Skills */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <h4 className="text-lg md:text-xl font-display font-bold text-[#F6F6F6]">
                  {exp.role}
                </h4>

                <ul className="flex flex-col gap-2.5">
                  {exp.achievements.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="text-[#F6F6F6]/75 text-sm md:text-base font-light leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="text-[#B0E0E6] mt-1.5 shrink-0 text-xs">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SECCIÓN DE DISCIPLINAS (SIN IMÁGENES — EDITORIAL PURO CON POWER)       */}
      {/* ========================================================================= */}
      <section
        id="disciplinas"
        className="px-6 md:px-12 lg:px-24 py-20 md:py-32 flex flex-col gap-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#F6F6F6]/10 pb-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight">
              Proyectos<span style={{ color: lightBlue }}>.</span>
            </h2>
          </div>
        </div>

        {/* Tarjetas a ancho completo sin imágenes */}
        <div className="flex flex-col gap-6">
          {DISCIPLINES.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.4 }}
              className="w-full bg-[#141418] border border-[#F6F6F6]/10 rounded-3xl p-8 md:p-10 lg:p-12 shadow-2xl hover:border-[#B0E0E6]/40 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Glow celeste tenue de fondo en hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#B0E0E6]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                {/* Información Principal: Número, Título y Descripción */}
                <div className="flex flex-col gap-4 max-w-3xl">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-[#B0E0E6] font-bold px-2.5 py-1 rounded-full bg-[#1A2A44]/40 border border-[#B0E0E6]/20">
                      {item.number}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#F6F6F6]/40">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-display font-bold text-[#F6F6F6] group-hover:text-[#B0E0E6] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#F6F6F6]/75 text-base md:text-lg font-light leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tags de herramientas */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[#0E0E10] border border-[#F6F6F6]/10 rounded-full text-xs font-mono text-[#F6F6F6]/60 group-hover:border-[#B0E0E6]/30 group-hover:text-[#B0E0E6] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Botón de acceso a la disciplina */}
                <div className="shrink-0 pt-2 lg:pt-0">
                  <Link
                    to={item.route}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#B0E0E6] text-[#0E0E10] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#F6F6F6] hover:scale-105 transition-all font-mono cursor-pointer shadow-lg"
                  >
                    <span>Ver Trabajos</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* ========================================================================= */}
      {/* 5. SECCIÓN SOBRE MÍ                                                       */}
      {/* ========================================================================= */}
      <section
        id="sobre-mi"
        className="px-6 md:px-12 lg:px-24 py-20 border-t border-[#F6F6F6]/10 bg-[#0A0A0C]"
      >
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#B0E0E6] block mb-2">
              Perfil Profesional
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight">
              Diseño multidisciplinario enfocado en producto y resultado.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#F6F6F6]/75 font-light text-base md:text-lg leading-relaxed">
            <p>
              Actualmente me encuentro cursando el último año de la <span className="text-[#F6F6F6] font-medium">Licenciatura en Tecnología Multimedial</span> en la <span className="text-[#B0E0E6] font-mono text-sm uppercase">Universidad Maimónides</span>, formación que me permite entender de manera fluida la arquitectura interfaces, la composición gráfica y la postproducción audiovisual.
            </p>
            <p>
              Abordo cada desafío combinando metodologías de UX con sensibilidad estética para garantizar que cada pantalla, pieza de contenido o edición de video responda a un objetivo claro, funcional y comunicacional.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CONTACTO & FOOTER                                                      */}
      {/* ========================================================================= */}
      <footer
        id="contacto"
        className="px-6 md:px-12 lg:px-24 py-24 border-t border-[#F6F6F6]/10 bg-[#0E0E10]"
      >
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-8">
          <h2 className="text-4xl md:text-7xl font-display font-bold uppercase tracking-tight">
            Creemos juntos<span style={{ color: lightBlue }}>.</span>
          </h2>

          <p className="text-[#F6F6F6]/60 max-w-lg text-base md:text-lg font-light">
            No tengas miedo de consultar, estoy dispuesto a ayudarte
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nicolascortese2004@gmail.com&su=Propuesta%20de%20Proyecto&body=Hola%20Nico,%20te%20escribo%20porque..."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#B0E0E6] text-[#0E0E10] font-mono text-xs uppercase tracking-widest font-bold rounded-full hover:bg-[#F6F6F6] hover:scale-105 transition-all shadow-2xl"
            >
              <Mail size={16} />
              <span>Gmail</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#F6F6F6]/20 font-mono text-xs uppercase tracking-widest rounded-full hover:border-[#B0E0E6] hover:text-[#B0E0E6] transition-all"
            >
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="pt-16 border-t border-[#F6F6F6]/10 w-full flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[#F6F6F6]/40">
            <p>© 2026 Nicolás Cortese. Todos los derechos reservados.</p>
            <p>Diseñado y desarrollado con React & Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
