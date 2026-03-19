import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FloatingParticles from "./FloatingParticles";

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="story-section relative">
      {/* Parallax background */}
      <motion.div
        style={{
          y: bgY,
          backgroundImage: "url(/images/main.png)",
        }}
        className="absolute inset-[-15%] bg-cover bg-center bg-no-repeat"
      />
      <div className="absolute inset-0 cinematic-overlay" />
      <FloatingParticles count={25} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="story-text text-base md:text-lg tracking-[0.3em] uppercase mb-8"
        >
          A Love Story
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="story-heading text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8"
        >
          A Love Story That Led
          <br />
          <span className="italic font-normal">to Forever</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          className="gold-divider"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2.5 }}
          className="story-text text-lg md:text-xl mt-8 italic font-light"
        >
          A journey that started with a moment...
          <br />
          and led to forever.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-sm tracking-[0.2em] uppercase text-gold/60 font-body">
            Scroll to begin
          </span>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
