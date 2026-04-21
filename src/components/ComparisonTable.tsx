import { Check, X, Sparkles, WifiOff, ShieldCheck, Database, EyeOff } from "lucide-react";

const competitors = ["Mint", "YNAB", "Monarch"];

const proofs = [
  { icon: Database, title: "Local-first storage", desc: "Every transaction lives in an encrypted SQLite file on your device — never a remote server." },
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
