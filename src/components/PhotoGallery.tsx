import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import Lightbox from "./Lightbox";

const photos = [
  { src: "/images/img1.png", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/img2.png", span: "" },
  { src: "/images/img3.png", span: "" },
  { src: "/images/img4.png", span: "md:col-span-2" },
  { src: "/images/img5.png", span: "" },
  { src: "/images/img6.png", span: "" },
  { src: "/images/img7.png", span: "" },
];

const galleryImages = photos.map((p) => p.src);

const PhotoGallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <section className="bg-warm-dark py-24 md:py-32">
        <div className="container mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
              Our Moments
            </p>
            <h2 className="story-heading text-4xl md:text-5xl lg:text-6xl font-light">
              A Gallery of <span className="italic">Us</span>
            </h2>
            <div className="gold-divider" />
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-6xl mx-auto auto-rows-[200px] md:auto-rows-[250px]">
            {photos.map((photo, i) => (
              <ScrollReveal key={i} delay={i * 0.08} className={photo.span}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full overflow-hidden rounded-sm cursor-pointer group relative"
                  onClick={() => setLightboxIndex(i)}
                >
                  <img
                    src={photo.src}
                    alt={`Memory ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-400 flex items-center justify-center">
                    <span className="text-cream/0 group-hover:text-cream/70 transition-all duration-300 text-sm tracking-[0.2em] uppercase font-body">
                      View
                    </span>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={galleryImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNext={() =>
          setLightboxIndex((i) =>
            i !== null ? (i + 1) % galleryImages.length : 0
          )
        }
        onPrev={() =>
          setLightboxIndex((i) =>
            i !== null
              ? (i - 1 + galleryImages.length) % galleryImages.length
              : 0
          )
        }
      />
    </>
  );
};

export default PhotoGallery;
