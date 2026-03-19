import { motion, useInView } from "framer-motion";
import { useRef, useMemo } from "react";

const SYMBOLS = ["♥", "✦", "✧", "♥", "✦", "♥"];

const HeartsExplosion = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.8;
        const distance = Math.random() * 220 + 80;
        return {
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 60,
          rotate: Math.random() * 360,
          scale: Math.random() * 0.9 + 0.4,
          delay: Math.random() * 0.6,
          symbol: SYMBOLS[i % SYMBOLS.length],
          size: Math.random() * 14 + 12,
        };
      }),
    []
  );

  return (
    <div
      ref={ref}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            fontSize: `${p.size}px`,
            color: "hsl(38 70% 65%)",
            textShadow: "0 0 10px hsl(38 70% 65% / 0.5)",
          }}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0, rotate: 0 }}
          animate={
            isInView
              ? {
                  opacity: [0, 1, 1, 0],
                  x: p.x,
                  y: p.y,
                  scale: [0, p.scale, p.scale * 0.8, 0],
                  rotate: p.rotate,
                }
              : {}
          }
          transition={{
            duration: 2.2,
            delay: p.delay,
            ease: "easeOut",
          }}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  );
};

export default HeartsExplosion;
