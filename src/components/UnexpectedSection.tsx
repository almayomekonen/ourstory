import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";

const UnexpectedSection = () => {
  return (
    <section className="story-section bg-warm-black relative overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/videos/fireworks.MP4"
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.25) 60%, rgba(0,0,0,0.65) 100%)",
        }}
      />
      <div className="relative z-[2]">
        <FloatingParticles count={12} />
      </div>
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <ScrollReveal>
          <motion.p
            className="story-text text-lg md:text-xl tracking-widest uppercase mb-10 text-gold/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2.5 }}
            viewport={{ once: true }}
          >
            Then something unexpected happened...
          </motion.p>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <p className="story-text text-2xl md:text-3xl lg:text-4xl font-light italic leading-relaxed">
            Our trip was supposed to be just another adventure.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.9}>
          <p className="story-text text-xl md:text-2xl font-light leading-relaxed mt-10 text-cream/60">
            But sometimes life writes a better story
            <br className="hidden md:block" />
            than we ever planned.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={1.2}>
          <div className="gold-divider mt-14" />
        </ScrollReveal>
      </div>
    </section>
  );
};

export default UnexpectedSection;
