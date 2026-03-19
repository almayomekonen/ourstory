import { useEffect } from "react";

const CursorTrail = () => {
  useEffect(() => {
    // Only on pointer-fine devices (desktop)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const NUM = 10;
    const particles: HTMLDivElement[] = [];
    const mousePos = { x: -200, y: -200 };
    const positions = Array.from({ length: NUM }, () => ({ x: -200, y: -200 }));

    for (let i = 0; i < NUM; i++) {
      const size = Math.max(2, 7 - i * 0.5);
      const opacity = Math.max(0.05, 0.7 - i * 0.065);
      const el = document.createElement("div");
      el.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: hsl(38 70% 65% / ${opacity});
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        will-change: left, top;
        transition: opacity 0.3s;
      `;
      document.body.appendChild(el);
      particles.push(el);
    }

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };

    let rafId: number;
    const animate = () => {
      positions[0].x = mousePos.x;
      positions[0].y = mousePos.y;
      for (let i = 1; i < NUM; i++) {
        positions[i].x += (positions[i - 1].x - positions[i].x) * 0.35;
        positions[i].y += (positions[i - 1].y - positions[i].y) * 0.35;
      }
      particles.forEach((el, i) => {
        el.style.left = `${positions[i].x}px`;
        el.style.top = `${positions[i].y}px`;
      });
      rafId = requestAnimationFrame(animate);
    };

    animate();
    document.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      particles.forEach((el) => el.remove());
    };
  }, []);

  return null;
};

export default CursorTrail;
