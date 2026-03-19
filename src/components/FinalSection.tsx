import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";

const FinalSection = () => {
  return (
    <section className="story-section bg-warm-black relative">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/videos/proposal.MP4"
      />
      <div className="absolute inset-0 bg-black/50 z-[1]" />
      <FloatingParticles count={35} />
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <ScrollReveal>
          <motion.h2
            className="story-heading text-6xl md:text-8xl lg:text-9xl font-light leading-tight"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: [0.25, 0.4, 0.25, 1] }}
            viewport={{ once: true }}
          >
            Forever
            <br />
            <span className="italic text-cream">starts now.</span>
          </motion.h2>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="gold-divider mt-12" />
          <div className="mt-12">
            <p className="font-display text-2xl md:text-3xl text-gold/80 italic">
              Fasika & Almayo
            </p>
            <p className="font-body text-lg text-cream/50 tracking-[0.3em] uppercase mt-4">
              Nov 18, 2026
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FinalSection;
