import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

interface TypewriterTextProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}

const TypewriterText = ({
  text,
  className = "",
  delay = 0,
  speed = 55,
}: TypewriterTextProps) => {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (isInView && !started) {
      const timeout = setTimeout(() => setStarted(true), delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, started, delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [started, text, speed]);

  const isDone = displayed.length >= text.length;

  return (
    <span ref={ref} className={className}>
      {displayed}
      {started && !isDone && (
        <span
          style={{
            display: "inline-block",
            width: "2px",
            height: "1em",
            background: "currentColor",
            marginLeft: "2px",
            verticalAlign: "middle",
            animation: "gentle-pulse 0.8s ease-in-out infinite",
          }}
        />
      )}
    </span>
  );
};

export default TypewriterText;
