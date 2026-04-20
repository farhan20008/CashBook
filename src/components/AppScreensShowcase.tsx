import { useState } from "react";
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

  return (
    <section className="py-24 px-6 border-t border-border overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            See it in action.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real screens from CashBook — beautifully designed, thoughtfully simple.
          </p>
        </div>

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
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 justify-center">
          {/* Phone frame */}
          <div className="relative flex-shrink-0">
            <div
              className="absolute inset-0 blur-3xl opacity-40 -z-10 scale-110"
              style={{ background: "radial-gradient(circle, var(--brand-glow), transparent 65%)" }}
            />
            <div className="w-[280px] md:w-[300px] rounded-[2.5rem] border-[6px] border-foreground/10 bg-foreground/5 p-2 shadow-2xl">
              <div className="rounded-[2rem] overflow-hidden bg-background">
                {/* Notch */}
                <div className="relative h-7 bg-foreground/5 flex items-center justify-center">
                  <div className="w-20 h-5 bg-foreground/10 rounded-b-xl" />
                </div>
                <img
                  src={screens[active].src}
                  alt={`CashBook ${screens[active].label} screen`}
                  className="w-full aspect-[9/18] object-cover object-top transition-opacity duration-300"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-md text-center lg:text-left">
            <h3 className="text-2xl font-bold">{screens[active].label}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed text-lg">
              {screens[active].desc}
            </p>
            <div className="mt-6 flex items-center gap-3 justify-center lg:justify-start">
              {screens.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    active === i ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}