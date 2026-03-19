import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";

const ParisSection = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bgRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section className="relative overflow-hidden">
      {/* Full-screen Paris background with parallax */}
      <div ref={bgRef} className="story-section relative">
        <motion.div
          style={{
            y: bgY,
            backgroundImage: "url(/images/img20.png)",
          }}
          className="absolute inset-[-15%] bg-cover bg-center bg-no-repeat"
        />
        <div className="absolute inset-0 cinematic-overlay-full" />
        <FloatingParticles count={30} />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <ScrollReveal>
            <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
              Chapter Three
            </p>
            <h2 className="story-heading-cream text-4xl md:text-6xl lg:text-7xl font-light mb-8 leading-tight">
              The <span className="italic text-gold">Paris</span> Story
            </h2>
            <div className="gold-divider" />
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="story-text text-xl md:text-2xl font-light mt-10 italic leading-relaxed">
              "In the city of lights, when everything felt uncertain,
              <br className="hidden md:block" />
              one moment changed everything..."
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <p className="story-text text-lg mt-10 font-light leading-relaxed max-w-2xl mx-auto">
              We got stuck in Paris. What felt like a challenge at first
              turned into the most magical, unexpected gift life could have given us.
              The streets glowed differently that night. The air felt lighter.
              And in that beautiful chaos, everything became crystal clear.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* The dramatic reveal */}
      <div className="story-section relative overflow-hidden">
        {/* Split background — left half */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/img23.JPG)" }}
        />
        {/* Split background — right half */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/img24.JPG)" }}
        />
        {/* Overlay to keep text readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.65) 100%)",
          }}
        />
        <FloatingParticles count={15} />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <ScrollReveal>
            <motion.p
              className="story-text text-2xl md:text-3xl tracking-widest uppercase mb-12 text-cream"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
            >
              And then...
            </motion.p>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <h2 className="story-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              That's where I asked her
              <br />
              <motion.span
                className="italic text-cream text-6xl md:text-8xl lg:text-9xl inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
                viewport={{ once: true }}
              >
                to marry me.
              </motion.span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={1.2}>
            <div className="gold-divider mt-12" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ParisSection;
