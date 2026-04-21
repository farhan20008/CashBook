import { Check, X, Sparkles, WifiOff, ShieldCheck, Database, EyeOff, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const competitors = ["Mint", "YNAB", "Monarch"];

const proofs: { icon: typeof Database; title: string; desc: string; tooltip?: string }[] = [
  {
    icon: Database,
    title: "Local-first storage",
    desc: "Your encrypted SQLite database is stored locally on your device — never uploaded, synced, or copied to a remote server.",
    tooltip: "SQLite is a single encrypted file kept inside CashBook's private app sandbox on your phone. Only you, unlocked via biometrics, can read it.",
  },
  { icon: EyeOff, title: "Zero tracking, zero analytics", desc: "No third-party SDKs, no behavioural profiling, no ad IDs. Your spending isn't a data point." },
  { icon: WifiOff, title: "Works fully offline", desc: "Airplane mode, subway, remote cabin — CashBook keeps working because it never needed the cloud." },
  { icon: ShieldCheck, title: "No account, no breach surface", desc: "Nothing to sign up for means nothing to leak. The only key to your data is your biometric." },
];

const rows: { feature: string; cashbook: boolean | string; others: (boolean | string)[]; highlight?: boolean }[] = [
  { feature: "100% offline — works without internet", cashbook: true, others: [false, false, false], highlight: true },
  { feature: "No account or sign-up required", cashbook: true, others: [false, false, false], highlight: true },
  { feature: "Data stored only on your device", cashbook: true, others: [false, false, false], highlight: true },
  { feature: "Zero tracking & analytics", cashbook: true, others: [false, false, false] },
  { feature: "Biometric (Face ID / Touch ID) lock", cashbook: true, others: [true, false, true] },
  { feature: "Free forever — no subscription", cashbook: true, others: [true, false, false] },
  { feature: "Bank connection required", cashbook: "Optional", others: ["Required", "Required", "Required"] },
  { feature: "Open / inspectable storage", cashbook: "SQLite", others: ["Cloud", "Cloud", "Cloud"] },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="h-5 w-5 text-primary mx-auto" />
    ) : (
      <X className="h-5 w-5 text-muted-foreground/50 mx-auto" />
    );
  }
  return <span className="text-xs md:text-sm text-muted-foreground">{value}</span>;
}

export function ComparisonTable() {
  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="h-3 w-3" />
            HOW WE COMPARE
          </span>
          <h2 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight">
            Privacy you can{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-text)" }}>
              actually verify.
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Most finance apps need your bank login, your email, and a server to phone home. CashBook needs none of that.
          </p>
        </div>

        {/* Privacy & Offline explainer */}
        <div
          className="mb-14 rounded-3xl border border-border p-8 md:p-10 grid md:grid-cols-[1.1fr_1fr] gap-10 items-center"
          style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary mb-3">
              <WifiOff className="h-3.5 w-3.5" />
              PRIVACY & OFFLINE BY DESIGN
            </div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
              Your money. Your phone. Nothing in between.
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              CashBook is built local-first: everything you log lives in an encrypted SQLite database on your device. There's no account to create, no server to breach, and no analytics SDK quietly watching what you spend.
            </p>
          </div>
          <ul className="space-y-3">
          <TooltipProvider delayDuration={150}>
            {proofs.map((p) => (
              <li
                key={p.title}
                className="flex items-start gap-3 p-4 rounded-xl border border-border/60 bg-background/40"
              >
                <div className="h-9 w-9 shrink-0 rounded-lg bg-primary/15 text-primary grid place-items-center">
                  <p.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm flex items-center gap-1.5">
                    {p.title}
                    {p.tooltip && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            aria-label={`More about ${p.title}`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Info className="h-3.5 w-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-xs text-xs leading-relaxed">
                          {p.tooltip}
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{p.desc}</div>
                </div>
              </li>
            ))}
          </TooltipProvider>
          </ul>
        </div>

        <div
          className="rounded-3xl border border-border overflow-hidden"
          style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-5 font-medium text-muted-foreground">Feature</th>
                  <th className="p-5 min-w-[120px]">
                    <div className="flex flex-col items-center gap-1">
                      <div className="inline-flex items-center gap-1.5 font-semibold text-primary">
                        <Sparkles className="h-4 w-4" />
                        CashBook
                      </div>
                      <span className="text-[10px] uppercase tracking-wider text-primary/70">Offline-first</span>
                    </div>
                  </th>
                  {competitors.map((c) => (
                    <th key={c} className="p-5 min-w-[100px] font-medium text-muted-foreground">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={i}
                    className={`border-b border-border last:border-0 ${
                      r.highlight ? "bg-primary/[0.03]" : ""
                    }`}
                  >
                    <td className="p-5 text-left font-medium">{r.feature}</td>
                    <td className="p-5 text-center bg-primary/5">
                      <Cell value={r.cashbook} />
                    </td>
                    {r.others.map((v, j) => (
                      <td key={j} className="p-5 text-center">
                        <Cell value={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-xs text-center text-muted-foreground">
          Comparison based on publicly available product information as of 2026. Other brands are property of their owners.
        </p>
      </div>
    </section>
  );
}
