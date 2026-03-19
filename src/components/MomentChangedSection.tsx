import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";

const MomentChangedSection = () => {
  return (
    <section className="story-section relative overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/videos/sea.MP4"
      />
      <div className="absolute inset-0 bg-black/55 z-[1]" />
      <FloatingParticles count={18} />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-8 font-body">
            The Turning Point
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <h2 className="story-heading-cream text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-10">
            The Moment{" "}
            <span className="italic text-gold">Everything Changed</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <div className="gold-divider" />
        </ScrollReveal>

        <ScrollReveal delay={0.8}>
          <p className="story-text text-xl md:text-2xl font-light italic leading-relaxed mt-10">
            In that unexpected moment…
          </p>
        </ScrollReveal>

        <ScrollReveal delay={1.1}>
          <motion.p
            className="story-text text-lg md:text-xl font-light leading-relaxed mt-8 text-cream/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
            viewport={{ once: true }}
          >
            I realized there was only one question that mattered.
          </motion.p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default MomentChangedSection;
