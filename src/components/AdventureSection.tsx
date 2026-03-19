import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import heroBg from "/images/img2.png";
import adventureBg from "/images/img3.png";
import proposalBg from "/images/img4.png";

const memories = [
  { image: heroBg, caption: "Our Adventures Together" },
  { image: adventureBg, caption: "Every Road Led to You" },
  { image: proposalBg, caption: "Moments We'll Never Forget" },
];

const AdventureSection = () => {
  return (
    <section className="story-section bg-warm-black py-24 md:py-32">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
            Chapter Two
          </p>
          <h2 className="story-heading text-4xl md:text-5xl lg:text-6xl font-light mb-6">
            The <span className="italic">Adventure</span>
          </h2>
          <div className="gold-divider" />
          <p className="story-text text-lg max-w-2xl mx-auto mt-8 font-light">
            Every trip, every laugh, every quiet evening together
            became another page in our story.
          </p>
        </ScrollReveal>

        {/* Photo Timeline */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {memories.map((memory, i) => (
            <ScrollReveal key={i} delay={i * 0.2}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-sm mb-4">
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-center text-cream/70 font-body text-lg italic">
                  {memory.caption}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdventureSection;
