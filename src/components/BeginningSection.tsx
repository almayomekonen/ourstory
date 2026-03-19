import ScrollReveal from "./ScrollReveal";
import adventureBg from "/images/img1.png";

const BeginningSection = () => {
  return (
    <section className="story-section bg-warm-dark">
      <div className="container mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
          {/* Text */}
          <ScrollReveal className="order-2 md:order-1">
            <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
              Chapter One
            </p>
            <h2 className="story-heading text-4xl md:text-5xl lg:text-6xl font-light mb-8 leading-tight">
              Where It
              <br />
              <span className="italic">All Began</span>
            </h2>
            <div className="gold-divider !mx-0" />
            <p className="story-text text-lg leading-relaxed font-light">
              Some love stories start with fireworks. Ours started with a look —
              a single moment that rewrote everything we thought we knew about fate.
            </p>
            <p className="story-text text-lg leading-relaxed font-light mt-6">
              From that very first conversation, there was something different.
              Something that made the world feel quieter, warmer, and infinitely more beautiful.
            </p>
          </ScrollReveal>

          {/* Image */}
          <ScrollReveal className="order-1 md:order-2" delay={0.3}>
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src={adventureBg}
                  alt="Where it all began"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-full h-full border border-gold/20 rounded-sm -z-10" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default BeginningSection;
