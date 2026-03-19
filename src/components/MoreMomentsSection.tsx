import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import heroBg from "/images/img5.png";
import adventureBg from "/images/img6.png";
import parisBg from "/images/img7.png";
import proposalBg from "/images/img8.png";
import img9 from "/images/img9.png";
import img10 from "/images/img10.png";
import img11 from "/images/img11.png";

const moments = [
  { src: heroBg, caption: "The way you looked at me that day", span: "md:col-span-2 md:row-span-2" },
  { src: adventureBg, caption: "Lost in the moment", span: "" },
  { src: parisBg, caption: "Dancing under city lights", span: "" },
  { src: proposalBg, caption: "Your hand in mine", span: "md:col-span-2" },
  { src: heroBg, caption: "A quiet morning together", span: "" },
  { src: img9, caption: "Adventures we never planned", span: "" }, 
  { src: img10, caption: "Adventures we never planned", span: "" },
  { src: img11, caption: "Adventures we never planned", span: "" },
];

const MoreMomentsSection = () => {
  return (
    <section className="bg-warm-dark py-24 md:py-32">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
            More Memories
          </p>
          <h2 className="story-heading text-4xl md:text-5xl lg:text-6xl font-light">
            More Moments <span className="italic">Along the Way</span>
          </h2>
          <div className="gold-divider" />
          <p className="story-text text-lg max-w-2xl mx-auto mt-8 font-light">
            Between the big milestones, there were a thousand little moments
            that quietly became the most beautiful parts of our story.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-6xl mx-auto auto-rows-[180px] md:auto-rows-[240px]">
          {moments.map((moment, i) => (
            <ScrollReveal key={i} delay={i * 0.1} className={moment.span}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full overflow-hidden rounded-sm cursor-pointer relative group"
              >
                <img
                  src={moment.src}
                  alt={moment.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <p className="text-cream font-body text-sm md:text-base italic">
                    {moment.caption}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoreMomentsSection;
