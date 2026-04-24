import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { useScrollAnimationSettings } from "@/components/ScrollAnimationSettings";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  style?: CSSProperties;
};

export function ScrollReveal({ children, className = "", delay = 0, id, style }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const revealId = id ?? generatedId;
  const { animationsEnabled, registerReveal, unregisterReveal } = useScrollAnimationSettings();
  // Start visible so SSR / no-JS / hydration-failure users still see content.
  // Will be set to false once on the client if animations are enabled, then
  // the observer transitions back to visible when in view.
  const [visible, setVisible] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    registerReveal(revealId, { label: id ?? revealId.replace(/:/g, ""), visible });
    return () => unregisterReveal(revealId);
  }, [id, registerReveal, revealId, unregisterReveal, visible]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setHydrated(true);

    if (!animationsEnabled) {
      setVisible(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    // If element is already in view at mount, keep visible immediately.
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) {
      setVisible(true);
      return;
    }

    setVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animationsEnabled]);

  // Avoid touching `hydrated` lint warning
  void hydrated;

  return (
    <div
      id={id}
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        visible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-[2px]"
      } ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}