import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";

const FutureSection = () => {
  return (
    <section className="story-section relative overflow-hidden !items-start">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url(/images/elal.JPG)" }}
      />
      <div className="absolute top-0 inset-0 bg-black/55 z-[1]" />
      <FloatingParticles count={20} />
      <div className="relative z-10 w-full text-center px-6 max-w-4xl mx-auto self-start pt-20 md:pt-28">
        <ScrollReveal>
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-body">
            Chapter Five
          </p>
          <h2 className="story-heading-cream text-4xl md:text-6xl lg:text-7xl font-light mb-8 leading-tight">
            And now...
            <br />
            <span className="italic text-gold">the next chapter begins.</span>
          </h2>
          <div className="gold-divider" />
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FutureSection;
