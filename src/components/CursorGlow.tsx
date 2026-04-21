import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(!mql.matches && fine.matches);
    update();
    mql.addEventListener("change", update);
    fine.addEventListener("change", update);
    return () => {
      mql.removeEventListener("change", update);
      fine.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    let x = 0, y = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) setVisible(true);
      if (!raf) {
        raf = requestAnimationFrame(() => {
          if (ref.current) {
            ref.current.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`;
          }
          raf = 0;
        });
      }
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <div
        ref={ref}
        className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full transition-opacity duration-300"
        style={{
          opacity: visible ? 1 : 0,
          background:
            "radial-gradient(circle, oklch(0.85 0.2 158 / 0.25) 0%, oklch(0.85 0.2 158 / 0.12) 30%, transparent 70%)",
          filter: "blur(20px)",
          willChange: "transform",
        }}
      />
    </div>
  );
}