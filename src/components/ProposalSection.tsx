import { useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import HeartsExplosion from "./HeartsExplosion";
import Lightbox from "./Lightbox";

const proposalImages = ["/images/img21.png", "/images/img22.png"];

const ProposalSection = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <section className="story-section relative overflow-hidden">
        {/* Video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/videos/proposal.MP4" type="video/mp4" />
        </video>
        {/* Deep cinematic overlay so text stays readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, hsl(20 10% 5% / 0.5) 0%, hsl(20 10% 5% / 0.75) 50%, hsl(20 10% 5% / 0.92) 100%)",
          }}
        />

        {/* Hearts burst — anchored to center of this section */}
        <HeartsExplosion />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto w-full py-32 md:py-40">
          <ScrollReveal className="mb-16">
            <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
              Chapter Four
            </p>
            <motion.h2
              className="story-heading text-6xl md:text-8xl lg:text-9xl font-light"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
              viewport={{ once: true }}
            >
              She said{" "}
              <span
                className="italic text-cream"
                style={{ textShadow: "0 0 60px hsl(38 70% 65% / 0.4)" }}
              >
                yes.
              </span>
            </motion.h2>
            <div className="gold-divider mt-8" />
          </ScrollReveal>

          {/* Photo layout — clickable for lightbox */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {proposalImages.map((src, i) => (
              <ScrollReveal key={i} delay={0.2 + i * 0.2}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                  className="group cursor-pointer"
                  onClick={() => setLightboxIndex(i)}
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-sm ring-0 group-hover:ring-1 ring-gold/30 transition-all duration-500">
                    <img
                      src={src}
                      alt={i === 0 ? "The proposal moment" : "Our Paris moment"}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.6} className="mt-16">
            <p
              className="story-text text-xl italic font-light max-w-2xl mx-auto"
              style={{
                borderLeft: "2px solid hsl(38 60% 55% / 0.4)",
                paddingLeft: "1.5rem",
                textAlign: "left",
              }}
            >
              In that moment, time stood still. Two hearts, one answer,
              and a lifetime of love stretching out before us like an endless golden road.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <Lightbox
        images={proposalImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNext={() =>
          setLightboxIndex((i) =>
            i !== null ? (i + 1) % proposalImages.length : 0
          )
        }
        onPrev={() =>
          setLightboxIndex((i) =>
            i !== null
              ? (i - 1 + proposalImages.length) % proposalImages.length
              : 0
          )
        }
      />
    </>
  );
};

export default ProposalSection;
