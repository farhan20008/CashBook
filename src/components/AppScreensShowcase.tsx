import { useState, useEffect, useRef } from "react";
import { Lock } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import screenOverview from "@/assets/screen-overview.jpg";
import screenTransactions from "@/assets/screen-transactions.jpg";
import screenGoals from "@/assets/screen-goals.jpg";
import screenAddExpense from "@/assets/screen-add-expense.jpg";
import screenNewGoal from "@/assets/screen-new-goal.jpg";

const screens = [
  { src: screenOverview, label: "Overview", desc: "See your total balance, income vs expenses, active goals and recent transactions at a glance." },
  { src: screenTransactions, label: "Transactions", desc: "Browse all transactions grouped by date with category icons and color-coded amounts." },
  { src: screenGoals, label: "Saving Goals", desc: "Track progress toward each goal with visual bars, deadlines, and quick fund actions." },
  { src: screenAddExpense, label: "Add Expense", desc: "Log expenses in seconds — pick a category, add a note, and you're done." },
  { src: screenNewGoal, label: "New Goal", desc: "Create savings goals with emoji icons, target amounts, deadlines, and custom colors." },
];

export function AppScreensShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pause autoplay when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Auto-advance every 4s — disabled when user prefers reduced motion
  useEffect(() => {
    if (paused || !inView || reducedMotion) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % screens.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, inView, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 px-4 sm:px-6 border-t border-border overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            See it in action.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real screens from CashBook — beautifully designed, thoughtfully simple.
          </p>
        </ScrollReveal>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {screens.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                active === i
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Phone frame + description */}
        <ScrollReveal className="flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16 justify-center" delay={120}>
          {/* Phone frame */}
          <div className="relative flex-shrink-0">
            <div
              className="absolute inset-0 blur-3xl opacity-40 -z-10 scale-110"
              style={{ background: "radial-gradient(circle, var(--brand-glow), transparent 65%)" }}
            />
            <div className="w-[260px] sm:w-[280px] md:w-[300px] rounded-[2.5rem] border-[6px] border-foreground/10 bg-foreground/5 p-2 shadow-2xl">
              <div className="rounded-[2rem] overflow-hidden bg-background">
                {/* Notch */}
                <div className="relative h-7 bg-foreground/5 flex items-center justify-center">
                  <div className="w-20 h-5 bg-foreground/10 rounded-b-xl" />
                </div>
                <div className="relative w-full aspect-[9/18] overflow-hidden">
                  {screens.map((s, i) => (
                    <img
                      key={s.label}
                      src={s.src}
                      alt={`CashBook ${s.label} screen`}
                      className={`absolute inset-0 w-full h-full object-cover object-top ease-out ${
                        reducedMotion ? "transition-opacity duration-200" : "transition-all duration-700"
                      } ${
                        active === i
                          ? "opacity-100 translate-x-0 scale-100"
                          : reducedMotion
                            ? "opacity-0 translate-x-0 scale-100"
                            : i < active
                              ? "opacity-0 -translate-x-6 scale-95"
                              : "opacity-0 translate-x-6 scale-95"
                      }`}
                    />
                  ))}
                  {/* Privacy badge — WCAG AA contrast via solid popover bg + foreground text */}
                  <div
                    className={`absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border-2 border-primary bg-popover text-popover-foreground shadow-lg ${
                      reducedMotion ? "" : "transition-opacity duration-500"
                    } ${active === 0 ? "opacity-100" : "opacity-95"}`}
                  >
                    <Lock className="h-3 w-3 text-primary" aria-hidden="true" />
                    <span>Stored on this device</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-md text-center lg:text-left">
            <div key={active} className="animate-fade-in">
              <h3 className="text-2xl font-bold">{screens[active].label}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed text-lg">
                {screens[active].desc}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 justify-center lg:justify-start">
              {screens.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View screen ${i + 1}: ${screens[i].label}`}
                  aria-current={active === i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    active === i ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}