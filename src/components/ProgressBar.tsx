import { useScroll, useSpring, motion } from "framer-motion";

const ProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, hsl(38 60% 35%), hsl(38 70% 60%), hsl(38 60% 35%))",
        boxShadow: "0 0 8px hsl(38 70% 60% / 0.6)",
      }}
    />
  );
};

export default ProgressBar;
