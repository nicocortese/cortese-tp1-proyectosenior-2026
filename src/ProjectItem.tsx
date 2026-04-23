import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

interface Props {
  project: {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    link?: string;
  };
  index: number;
  setCursorVariant: (variant: string) => void;
}

export default function ProjectItem({
  project,
  index,
  setCursorVariant,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const textRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const textYParallax = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);
  const imageScrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const isOddVisual = index % 2 === 0;
  const isLightBackground = false; //
  const accentColor = isLightBackground ? "#1A2A44" : "#B0E0E6";

  return (
    <section
      ref={ref}
      className="w-full min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-32 border-b border-[#F6F6F6]/10 last:border-none relative overflow-hidden bg-[#0E0E10] text-[#F6F6F6]"
    >
      {/* NÚMERO FLOTANTE PARALLAX */}
      <motion.div
        style={{ y: textYParallax }}
        className={`hidden xl:block absolute top-1/2 -translate-y-1/2 ${isOddVisual ? "left-12" : "right-12"}`}
      >
        <span
          style={{ color: accentColor }}
          className="font-mono text-sm tracking-widest font-bold opacity-80"
        >
          0{index + 1}
        </span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 w-full items-center relative z-10">
        {/* TEXTO PARALLAX Y FADE-IN REPETIBLE */}
        <motion.div
          ref={textRef}
          style={{ y: textYParallax }}
          initial={{ opacity: 0, x: isOddVisual ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: "-20%" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className={`lg:col-span-5 flex flex-col space-y-8 will-change-transform ${
            isOddVisual
              ? "lg:order-1 items-start text-left"
              : "lg:order-2 items-end text-right"
          }`}
        >
          <div
            className={`flex flex-col space-y-3 ${isOddVisual ? "items-start" : "items-end"}`}
          >
            <span
              style={{ color: accentColor }}
              className="xl:hidden font-mono text-sm tracking-widest font-bold pb-2"
            >
              0{index + 1}
            </span>
            <p
              style={{ color: accentColor }}
              className="font-display font-bold text-sm uppercase tracking-[0.2em]"
            >
              {project.category}
            </p>
          </div>

          <h3 className="text-6xl md:text-8xl lg:text-[7vw] xl:text-[8vw] font-bold leading-[0.85] tracking-tighter text-[#F6F6F6] break-words hyphens-none">
            {project.title}
          </h3>

          <p className="text-[#F6F6F6]/60 text-xl font-light leading-relaxed max-w-md">
            {project.description}
          </p>

          <motion.a
            href={project.link || "https://www.behance.net/nicolascortese2"}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.05,
              borderColor: accentColor,
              color: accentColor,
            }}
            whileTap={{ scale: 0.95 }}
            className="group w-max flex items-center gap-3 mt-4 px-8 py-5 border border-[#F6F6F6]/30 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300"
          >
            Ver proyecto
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.a>
        </motion.div>

        <motion.a
          href={project.link || "https://www.behance.net/nicolascortese2"}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setCursorVariant("project")}
          onMouseLeave={() => setCursorVariant("default")}
          className={`lg:col-span-7 relative group w-full overflow-hidden block ${
            isOddVisual ? "lg:order-2" : "lg:order-1"
          }`}
          whileHover={{ scale: 0.95 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "transform" }}
        >
          <div className="w-full aspect-[16/10] relative overflow-hidden bg-transparent rounded-sm">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#0E0E10]/80 to-transparent z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />

            <motion.img
              style={{ scale: imageScrollScale }}
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover origin-center transform-gpu will-change-transform z-0"
            />
          </div>
        </motion.a>
      </div>
    </section>
  );
}
