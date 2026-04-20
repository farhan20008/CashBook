import { useEffect, useState } from "react";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Coffee, ShoppingBag, Car } from "lucide-react";

export function PhoneMockup() {
  const [balance, setBalance] = useState(12847);
  const [barHeights, setBarHeights] = useState([40, 65, 50, 80, 55, 90, 70]);

  useEffect(() => {
    const bal = setInterval(() => {
      setBalance((b) => b + Math.floor(Math.random() * 40) - 10);
    }, 1800);
    const bars = setInterval(() => {
      setBarHeights((arr) =>
        arr.map((h) => Math.max(25, Math.min(95, h + (Math.random() * 20 - 10))))
      );
    }, 1400);
    return () => {
      clearInterval(bal);
      clearInterval(bars);
    };
  }, []);

  const transactions = [
    { icon: Coffee, label: "Morning coffee", amount: -4.5, color: "text-orange-300" },
    { icon: ShoppingBag, label: "Groceries", amount: -62.3, color: "text-pink-300" },
    { icon: ArrowUpRight, label: "Salary", amount: 2400, color: "text-primary" },
    { icon: Car, label: "Fuel", amount: -48.2, color: "text-blue-300" },
  ];

  return (
    <div className="relative mx-auto w-[280px] md:w-[320px] aspect-[9/19] rounded-[3rem] border-[10px] border-secondary/80 bg-background shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
      style={{ boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6), var(--shadow-glow)" }}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-24 bg-secondary/90 rounded-b-2xl z-10" />

      {/* Screen */}
      <div
        className="relative h-full w-full rounded-[2.2rem] overflow-hidden p-5 flex flex-col gap-4"
        style={{ background: "var(--gradient-hero)" }}
      >
        {/* Status bar */}
        <div className="flex justify-between items-center text-[10px] font-semibold text-foreground/80 pt-1">
          <span>9:41</span>
          <div className="flex gap-1">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-primary">LIVE</span>
          </div>
        </div>

        {/* Balance card */}
        <div
          className="p-4 rounded-2xl border border-primary/30"
          style={{ background: "var(--gradient-card)" }}
        >
          <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Total Balance</div>
          <div className="mt-1 flex items-baseline gap-1 font-bold tracking-tight">
            <span className="text-xs text-primary">$</span>
            <span className="text-2xl tabular-nums transition-all">
              {balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-1 text-[10px] text-primary">
            <TrendingUp className="h-3 w-3" />
            +12.4% this month
          </div>
        </div>

        {/* Live bar chart */}
        <div className="p-3 rounded-2xl border border-border" style={{ background: "var(--gradient-card)" }}>
          <div className="flex items-center justify-between text-[10px] mb-2">
            <span className="font-semibold">Weekly spend</span>
            <span className="text-muted-foreground">7 days</span>
          </div>
          <div className="flex items-end gap-1.5 h-16">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md transition-[height] duration-1000 ease-out"
                style={{
                  height: `${h}%`,
                  background: `linear-gradient(to top, var(--primary), var(--accent))`,
                  opacity: 0.4 + (h / 200),
                }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1 text-[8px] text-muted-foreground">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="flex-1 space-y-2 overflow-hidden">
          <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Recent</div>
          {transactions.map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-2 p-2 rounded-xl border border-border"
              style={{ background: "var(--gradient-card)", animation: `float ${5 + i}s ease-in-out infinite` }}
            >
              <div className={`h-7 w-7 rounded-lg bg-primary/15 grid place-items-center ${t.color}`}>
                <t.icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-medium truncate">{t.label}</div>
              </div>
              <div className={`text-[11px] font-semibold tabular-nums ${t.amount > 0 ? "text-primary" : "text-foreground/70"}`}>
                {t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Home indicator */}
        <div className="mx-auto h-1 w-24 rounded-full bg-foreground/30" />
      </div>
    </div>
  );
}