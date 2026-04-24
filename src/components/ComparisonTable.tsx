import type { ReactNode } from "react";
import { Check, X, Sparkles, WifiOff, ShieldCheck, Database, EyeOff, Info, Fingerprint, ArrowRight } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const competitors = ["Mint", "YNAB", "Monarch"];

type Proof = {
  icon: typeof Database;
  title: string;
  desc: ReactNode;
  tooltip?: string;
};

const proofs: Proof[] = [
  {
    icon: Database,
    title: "Local-first storage",
    desc: (
      <>
        Your encrypted SQLite database is stored locally on your device — never uploaded, synced, or copied to a remote server. Unlock requires{" "}
        <BiometricMention />.
      </>
    ),
    tooltip: "SQLite is a single encrypted file kept inside CashBook's private app sandbox on your phone. Only you can read it.",
  },
  { icon: EyeOff, title: "Zero tracking, zero analytics", desc: "No third-party SDKs, no behavioural profiling, no ad IDs. Your spending isn't a data point." },
  { icon: WifiOff, title: "Works fully offline", desc: "Airplane mode, subway, remote cabin — CashBook keeps working because it never needed the cloud." },
  { icon: ShieldCheck, title: "No account, no breach surface", desc: "Nothing to sign up for means nothing to leak. The only key to your data is your biometric." },
];

function BiometricMention() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label="What biometrics CashBook uses to unlock"
          className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-dotted underline-offset-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:text-primary transition-colors"
        >
          <Fingerprint className="h-3.5 w-3.5" aria-hidden="true" />
          biometrics
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs text-xs leading-relaxed">
        Face ID, Touch ID, or your device's fingerprint sensor — the encryption key never leaves your phone's secure enclave.
      </TooltipContent>
    </Tooltip>
  );
}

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
    <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="h-3 w-3" />
            HOW WE COMPARE
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Privacy you can{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-text)" }}>
              actually verify.
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Most finance apps need your bank login, your email, and a server to phone home. CashBook needs none of that.
          </p>
        </ScrollReveal>

        {/* Privacy & Offline explainer */}
        <ScrollReveal
          className="mb-14 rounded-3xl border border-border p-6 sm:p-8 md:p-10 grid md:grid-cols-[1.1fr_1fr] gap-8 sm:gap-10 items-center"
          style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary mb-3">
              <WifiOff className="h-3.5 w-3.5" />
              PRIVACY & OFFLINE BY DESIGN
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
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
                            className="inline-flex items-center justify-center h-5 w-5 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                          >
                            <Info className="h-3.5 w-3.5" aria-hidden="true" />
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
        </ScrollReveal>

        {/* Learn how it works CTA */}
        <div className="-mt-6 mb-14 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full gap-2"
            onClick={() => {
              document.getElementById("privacy-how")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Learn how it works
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Privacy How It Works */}
        <ScrollReveal id="privacy-how" className="mb-14 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              <ShieldCheck className="h-3 w-3" />
              HOW PRIVACY WORKS
            </span>
            <h3 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Three steps. Zero servers.
            </h3>
          </div>
          <ol className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[
              { icon: Database, step: "01", title: "Stored locally", desc: "Every transaction is written to an encrypted SQLite file inside CashBook's private app sandbox on your device." },
              { icon: Fingerprint, step: "02", title: "Unlocked by you", desc: "The encryption key lives in your phone's secure enclave and is only released after Face ID, Touch ID, or fingerprint verification." },
              { icon: WifiOff, step: "03", title: "Never transmitted", desc: "There is no sync endpoint, no analytics call, no background upload. The app has no idea the internet exists." },
            ].map((s) => (
              <li
                key={s.step}
                className="p-6 rounded-2xl border border-border"
                style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary grid place-items-center">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{s.step}</span>
                </div>
                <h4 className="font-semibold">{s.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>

        <div
          className="rounded-3xl border border-border overflow-hidden"
          style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 sm:p-5 font-medium text-muted-foreground min-w-[180px]">Feature</th>
                  <th className="p-3 sm:p-5 min-w-[120px]">
                    <div className="flex flex-col items-center gap-1">
                      <div className="inline-flex items-center gap-1.5 font-semibold text-primary">
                        <Sparkles className="h-4 w-4" />
                        CashBook
                      </div>
                      <span className="text-[10px] uppercase tracking-wider text-primary/70">Offline-first</span>
                    </div>
                  </th>
                  {competitors.map((c) => (
                    <th key={c} className="p-3 sm:p-5 min-w-[100px] font-medium text-muted-foreground">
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
                    <td className="p-3 sm:p-5 text-left font-medium">{r.feature}</td>
                    <td className="p-3 sm:p-5 text-center bg-primary/5">
                      <Cell value={r.cashbook} />
                    </td>
                    {r.others.map((v, j) => (
                      <td key={j} className="p-3 sm:p-5 text-center">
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
