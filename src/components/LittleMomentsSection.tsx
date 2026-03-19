import ScrollReveal from "./ScrollReveal";
import heroBg from "/images/img13.png";
import adventureBg from "/images/img14.png";
import parisBg from "/images/img15.png";
import proposalBg from "/images/img16.png";

const littleMoments = [
  { image: heroBg, text: "Late night talks that turned into early mornings", direction: "left" as const },
  { image: adventureBg, text: "Random adventures that became our favorite memories", direction: "right" as const },
  { image: parisBg, text: "Laughing at nothing until our stomachs hurt", direction: "left" as const },
  { image: proposalBg, text: "Quiet moments that meant everything", direction: "right" as const },
];

const LittleMomentsSection = () => {
  return (
    <section className="bg-warm-black py-24 md:py-32">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
            The Details
          </p>
          <h2 className="story-heading text-4xl md:text-5xl lg:text-6xl font-light">
            Little Moments That Became{" "}
            <span className="italic">Everything</span>
          </h2>
          <div className="gold-divider" />
        </ScrollReveal>

        <div className="max-w-5xl mx-auto space-y-20 md:space-y-28">
          {littleMoments.map((moment, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={i}
                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8 md:gap-14`}
              >
                <ScrollReveal
                  delay={0.1}
                  direction={moment.direction}
                  className="w-full md:w-1/2"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-sm">
                    <img
                      src={moment.image}
                      alt={moment.text}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal
                  delay={0.3}
                  direction={isEven ? "right" : "left"}
                  className="w-full md:w-1/2"
                >
                  <div className={`text-center ${isEven ? "md:text-left" : "md:text-right"}`}>
                    <div className={`gold-divider ${isEven ? "md:mx-0 md:mr-auto" : "md:mx-0 md:ml-auto"} mb-6`} />
                    <p className="story-text text-xl md:text-2xl italic font-light leading-relaxed">
                      "{moment.text}"
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LittleMomentsSection;
