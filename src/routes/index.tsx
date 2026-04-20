import { createFileRoute } from "@tanstack/react-router";
import appMockup from "@/assets/app-mockup.png";
import { Button } from "@/components/ui/button";
import { Shield, Fingerprint, Target, Bell, Palette, Download, Apple, ArrowRight, Sparkles, TrendingUp, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "CashBook — Offline-first personal finance, refined." },
      { name: "description", content: "A beautifully minimal, privacy-first finance app. Track income, expenses and goals — all stored locally on your device." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="h-8 w-8 rounded-lg bg-primary grid place-items-center text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            CashBook
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how" className="hover:text-foreground transition-colors">How it works</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Reviews</a>
          </div>
          <Button variant="default" size="sm" className="rounded-full">Get the app</Button>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="relative pt-32 pb-24 px-6"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              100% OFFLINE & PRIVATE
            </span>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
              Master your money.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-text)" }}
              >
                Keep it absolute.
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              A beautifully refined approach to personal finance. Achieve your goals with <span className="text-foreground font-medium">zero cloud sync</span>. Complete financial sovereignty, locked behind your biometrics.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-full h-12 px-6 gap-2" style={{ boxShadow: "var(--shadow-glow)" }}>
                <Apple className="h-4 w-4" />
                Download for Mobile
              </Button>
              <Button size="lg" variant="secondary" className="rounded-full h-12 px-6 gap-2">
                <Download className="h-4 w-4" />
                Get on Google Play
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> No account needed</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Local-only data</div>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="relative flex justify-center">
            <div
              className="absolute inset-0 blur-3xl opacity-60"
              style={{ background: "radial-gradient(circle at center, var(--brand-glow), transparent 60%)" }}
            />
            <img
              src={appMockup}
              alt="CashBook finance app interface"
              width={768}
              height={1280}
              className="relative max-w-sm w-full drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Refined features.
              <br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-text)" }}>Purposefully built.</span>
            </h2>
          </div>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="group relative p-8 rounded-2xl border border-border transition-[transform,box-shadow] hover:-translate-y-1"
                style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="h-11 w-11 rounded-xl bg-primary/15 text-primary grid place-items-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">How it works.</h2>
            <p className="mt-4 text-muted-foreground">Simple to start. Powerful to use. Completely offline.</p>
          </div>
          <div className="mt-16 relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent hidden md:block" />
            <div className="space-y-6">
              {steps.map((s, i) => (
                <div key={s.title} className={`md:grid md:grid-cols-2 md:gap-8 items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                  <div className={i % 2 ? "md:text-left" : "md:text-right"}>
                    <div
                      className="inline-block p-6 rounded-2xl border border-border text-left"
                      style={{ background: "var(--gradient-card)" }}
                    >
                      <div className="flex items-center gap-2 text-primary">
                        <s.icon className="h-5 w-5" />
                        <span className="font-semibold">{s.title}</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground max-w-sm">{s.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex justify-center">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground grid place-items-center font-semibold" style={{ boxShadow: "var(--shadow-glow)" }}>
                      {i + 1}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-center">Trusted by privacy enthusiasts.</h2>
          <div className="mt-16 grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="p-8 rounded-2xl border border-border" style={{ background: "var(--gradient-card)" }}>
                <p className="text-sm leading-relaxed text-foreground/90">"{t.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 grid place-items-center text-primary font-semibold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto mb-24" id="faq">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Frequently asked.</h2>
            <p className="mt-4 text-muted-foreground">Everything you need to know about privacy, pricing and how CashBook works.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl border border-border px-6 data-[state=open]:border-primary/40"
                style={{ background: "var(--gradient-card)" }}
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div
          className="max-w-4xl mx-auto rounded-3xl p-12 md:p-16 text-center border border-primary/30"
          style={{ background: "var(--gradient-hero)", boxShadow: "var(--shadow-glow)" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Own your finances. Literally.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Download CashBook and take back control — no accounts, no servers, no compromise.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="rounded-full h-12 px-6 gap-2">Get started free <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>

      <footer className="py-10 px-6 border-t border-border text-sm text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-4">
          <div>© 2026 CashBook. Built for privacy.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  { icon: Shield, title: "Privacy First", desc: "100% offline SQLite database. Your financial data lives completely private and secure on your device." },
  { icon: Fingerprint, title: "Biometric Lock", desc: "Secure your finances with Face ID or Touch ID. Instant access, maximum security." },
  { icon: Target, title: "Goal Tracking", desc: "Set milestones and visualize your progress. Achieve your financial targets with clarity." },
  { icon: Bell, title: "Smart Alerts", desc: "Intelligent budget notifications when you reach 80% usage. Stay disciplined, effortlessly." },
  { icon: Palette, title: "Custom Themes", desc: "Tailor your experience with dynamic typography and curated color schemes." },
  { icon: TrendingUp, title: "Rich Insights", desc: "Beautiful charts and breakdowns reveal where your money truly goes — no spreadsheets required." },
];

const steps = [
  { icon: Download, title: "Securely Onboard", desc: "Download CashBook and set up your secure PIN or biometric lock. Your data never leaves your device." },
  { icon: CheckCircle2, title: "Track & Categorize", desc: "Log income and expenses with intelligent categorization. Watch your financial patterns emerge." },
  { icon: TrendingUp, title: "Achieve Goals", desc: "Set savings targets and watch your progress with beautiful visualizations and milestone celebrations." },
];

const testimonials = [
  { name: "Sarah Chen", role: "Freelance Designer", quote: "CashBook completely changed how I manage my finances. The offline feature gives me peace of mind knowing my data is truly private." },
  { name: "Michael Rodriguez", role: "Small Business Owner", quote: "The biometric lock and SQLite database make this the most secure finance app I've ever used. Perfect for my business expenses." },
  { name: "Emily Watson", role: "Financial Consultant", quote: "I recommend CashBook to all my privacy-conscious clients. The goal tracking features are intuitive and effective." },
];

const faqs = [
  { q: "Is my financial data really stored only on my device?", a: "Yes. CashBook uses a local SQLite database on your phone. There are no servers, no accounts, and no cloud sync — your data physically cannot leave your device unless you export it yourself." },
  { q: "How much does CashBook cost?", a: "CashBook is free to download with all core tracking, goals and biometric features included. A one-time Pro upgrade unlocks custom themes, advanced insights and unlimited goals — no subscriptions, ever." },
  { q: "What happens to my data if I lose my phone?", a: "Because everything is local, losing your device means losing the data unless you've created an encrypted backup. We provide an optional encrypted export you can save to your own iCloud, Google Drive or local storage." },
  { q: "Do you collect any analytics or tracking?", a: "No analytics, no telemetry, no third-party SDKs. The app makes zero outbound network requests during normal use. You can verify this in your device's network logs." },
  { q: "Can I use CashBook on multiple devices?", a: "Each device keeps its own private database. To move between devices, use the encrypted export/import feature — you stay in full control of when and where your data travels." },
  { q: "Is there a refund policy for the Pro upgrade?", a: "Yes. We honor the standard App Store and Google Play refund windows, no questions asked. If something isn't right, just reach out." },
];
