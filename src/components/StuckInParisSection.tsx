import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";
import TypewriterText from "./TypewriterText";

const parisPhotos = [
  { src: "/images/img18.png", caption: "A night we'll never forget" },
  { src: "/images/img19.png", caption: "Finding magic in the unexpected" },
  { src: "/images/img20.png", caption: "The streets that held our story" },
];

const StuckInParisSection = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bgRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section className="relative overflow-hidden">
      {/* Full-screen headline with parallax backdrop */}
      <div ref={bgRef} className="story-section relative">
        <motion.div
          style={{
            y: bgY,
            backgroundImage: "url(/images/img17.png)",
          }}
          className="absolute inset-[-15%] bg-cover bg-center bg-no-repeat"
        />
        <div className="absolute inset-0 cinematic-overlay-full" />
        <FloatingParticles count={25} />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <ScrollReveal>
            <motion.h2
              className="story-heading text-5xl md:text-7xl lg:text-8xl font-light leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: [0.25, 0.4, 0.25, 1] }}
              viewport={{ once: true }}
            >
              <TypewriterText
                text="And then we got stuck in Paris..."
                delay={0.6}
                speed={48}
              />
            </motion.h2>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="gold-divider mt-8 mb-10" />
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <p className="story-text text-xl md:text-2xl font-light italic leading-relaxed">
              Our flight home was cancelled. Stranded — just the two of us,
              <br className="hidden md:block" />
              with nowhere to be and nowhere else we'd rather be.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.9}>
            <p className="story-text text-lg mt-8 font-light leading-relaxed max-w-2xl mx-auto text-cream/70">
              What started as stress slowly melted into something we hadn't
              planned for — late night walks along the Seine, hidden cafés,
              the kind of conversations you only have when the world goes quiet.
              The city wrapped itself around us, and suddenly being "stuck"
              felt like the greatest gift we'd ever received.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Paris photo gallery */}
      <div className="bg-warm-dark py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {parisPhotos.map((photo, i) => (
              <ScrollReveal key={i} delay={i * 0.2}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-sm mb-4">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-center text-cream/60 font-body text-base italic">
                    {photo.caption}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StuckInParisSection;
