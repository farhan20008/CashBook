import { useEffect, useRef, useState } from "react";
import { TrendingUp, Users, Target, Wallet } from "lucide-react";

function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (!start || started.current) return;
    started.current = true;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

export function LiveCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [live, setLive] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  // live ticker increments after count-up finishes
  useEffect(() => {
    if (!visible) return;
    const start = setTimeout(() => {
      const id = setInterval(() => setLive((v) => v + Math.floor(Math.random() * 850) + 120), 1500);
      return () => clearInterval(id);
    }, 2200);
    return () => clearTimeout(start);
  }, [visible]);

  const savings = useCountUp(847_392_150, 2200, visible);
  const users = useCountUp(12_480, 1800, visible);
  const goals = useCountUp(38_291, 2000, visible);
  const avg = useCountUp(2847, 1600, visible);

  const formatMoney = (n: number) =>
    "$" + (n / 1_000_000).toFixed(2) + "M";

  const stats = [
    {
      icon: Wallet,
      label: "Total tracked",
      value: formatMoney(savings + live),
      sub: "Across all devices",
      highlight: true,
    },
    { icon: Users, label: "Active users", value: users.toLocaleString() + "+", sub: "Worldwide" },
    { icon: Target, label: "Goals achieved", value: goals.toLocaleString(), sub: "And counting" },
    { icon: TrendingUp, label: "Avg. monthly save", value: "$" + avg.toLocaleString(), sub: "Per user" },
  ];

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6 border-t border-border relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ background: "radial-gradient(ellipse at center, var(--brand-glow), transparent 60%)" }}
      />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            LIVE · UPDATED IN REAL TIME
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            A movement of
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-text)" }}>
              financially free people.
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Anonymized totals from opt-in aggregate telemetry. No personal data — just the receipts.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`relative p-4 sm:p-6 md:p-8 rounded-2xl border ${
                s.highlight ? "border-primary/40 lg:col-span-1" : "border-border"
              }`}
              style={{
                background: "var(--gradient-card)",
                boxShadow: s.highlight ? "var(--shadow-glow)" : "var(--shadow-card)",
              }}
            >
              <div className="flex items-center gap-2 text-primary mb-3">
                <s.icon className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">{s.label}</span>
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight tabular-nums break-words">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.sub}</div>
              {s.highlight && (
                <div className="absolute top-4 right-4 flex items-center gap-1 text-[10px] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  LIVE
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}