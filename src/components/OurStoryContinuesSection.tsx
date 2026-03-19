import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import parisBg from "@/assets/paris-bg.jpg";
import adventureBg from "@/assets/adventure-bg.jpg";
import proposalBg from "@/assets/proposal-bg.jpg";

const galleryPhotos = [
  { src: heroBg, height: "h-[280px] md:h-[350px]" },
  { src: parisBg, height: "h-[220px] md:h-[280px]" },
  { src: adventureBg, height: "h-[300px] md:h-[380px]" },
  { src: proposalBg, height: "h-[240px] md:h-[300px]" },
  { src: heroBg, height: "h-[260px] md:h-[320px]" },
  { src: parisBg, height: "h-[290px] md:h-[360px]" },
  { src: adventureBg, height: "h-[230px] md:h-[290px]" },
  { src: proposalBg, height: "h-[270px] md:h-[340px]" },
  { src: heroBg, height: "h-[250px] md:h-[310px]" },
];

const OurStoryContinuesSection = () => {
  // Split into columns for masonry effect
  const columns = [
    galleryPhotos.filter((_, i) => i % 3 === 0),
    galleryPhotos.filter((_, i) => i % 3 === 1),
    galleryPhotos.filter((_, i) => i % 3 === 2),
  ];

  return (
    <section className="bg-warm-black py-24 md:py-32">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
            Every Frame a Memory
          </p>
          <h2 className="story-heading text-4xl md:text-5xl lg:text-6xl font-light">
            Our Story <span className="italic">Continues</span>
          </h2>
          <div className="gold-divider" />
        </ScrollReveal>

        {/* Masonry gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-6xl mx-auto">
          {columns.map((column, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-3 md:gap-4">
              {column.map((photo, i) => (
                <ScrollReveal key={i} delay={(colIndex * 0.1) + (i * 0.15)}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                    className={`${photo.height} overflow-hidden rounded-sm cursor-pointer`}
                  >
                    <img
                      src={photo.src}
                      alt={`Memory ${colIndex * 3 + i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStoryContinuesSection;
