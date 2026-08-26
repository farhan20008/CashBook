import { createFileRoute } from "@tanstack/react-router";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, Fingerprint, Target, Bell, Palette, Download, Apple, ArrowRight, Sparkles, TrendingUp, CheckCircle2, Lock, Star, Zap, WifiOff, Bug, Menu } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { PhoneMockup } from "@/components/PhoneMockup";
import { LiveCounter } from "@/components/LiveCounter";
import { AppScreensShowcase } from "@/components/AppScreensShowcase";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ScrollReveal } from "@/components/ScrollReveal";

export const navbarRevealBaseDelay = 0;
export const navbarRevealStepDelay = 70;

export const navbarItems = [
  { id: "nav-index", label: "Index", href: "#", active: true },
  { id: "nav-features", label: "Features", href: "#features" },
  { id: "nav-how", label: "How", href: "#how" },
  { id: "nav-reviews", label: "Reviews", href: "#testimonials" },
];

export const getNavbarRevealDelay = (index: number) => navbarRevealBaseDelay + index * navbarRevealStepDelay;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "CashBook — Offline-first personal finance, refined." },
      { name: "description", content: "A beautifully minimal, privacy-first finance app. Track income, expenses and goals — all stored locally on your device." },
      { property: "og:title", content: "CashBook — Offline-first personal finance" },
      {
        property: "og:description",
        content:
          "Track income, expenses and savings goals fully offline. CashBook keeps every transaction in an encrypted SQLite database on your device, unlocked by Face ID or Touch ID — no accounts, no cloud sync, no tracking.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://yourcashbook.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CashBook — Offline-first personal finance" },
      {
        name: "twitter:description",
        content:
          "Track income, expenses and savings goals fully offline. Encrypted on-device storage, biometric lock, zero cloud sync.",
      },
    ],
    links: [{ rel: "canonical", href: "https://yourcashbook.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "CashBook",
          applicationCategory: "FinanceApplication",
          operatingSystem: "iOS, Android",
          description:
            "Offline-first personal finance app that stores income, expenses and savings goals in an encrypted on-device database, locked behind biometrics.",
          url: "https://yourcashbook.lovable.app/",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            ratingCount: "12000",
          },
        }),
      },
    ],
  }),
});

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const howLineRef = useRef<HTMLDivElement>(null);
  const [howLineVisible, setHowLineVisible] = useState(false);

  useEffect(() => {
    const el = howLineRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setHowLineVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHowLineVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNavbarAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

    if (href === "#") {
      window.history.pushState(null, "", window.location.pathname);
      window.scrollTo({ top: 0, behavior });
      setMobileMenuOpen(false);
      return;
    }

    const section = document.getElementById(href.slice(1));
    if (!section) {
      setMobileMenuOpen(false);
      return;
    }

    window.history.pushState(null, "", href);
    section.scrollIntoView({ behavior, block: "start" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between rounded-full border border-border bg-popover/80 pl-2.5 pr-2 text-popover-foreground shadow-lg backdrop-blur-xl">
          <ScrollReveal id="nav-brand" delay={getNavbarRevealDelay(0)}>
            <a href="#" className="flex items-center gap-2 rounded-full pl-1 pr-3 text-sm font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>CashBook</span>
              <span className="text-primary hidden sm:inline" aria-hidden="true">–</span>
            </a>
          </ScrollReveal>
          <div className="hidden h-8 items-center border-l border-border pl-2 md:flex">
            {navbarItems.map((item, index) => (
              <ScrollReveal key={item.id} id={item.id} delay={getNavbarRevealDelay(index + 1)}>
                <a
                  href={item.href}
                  onClick={(event) => handleNavbarAnchorClick(event, item.href)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    item.active
                      ? "bg-primary/15 text-foreground hover:bg-primary/20"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </ScrollReveal>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <ScrollReveal id="nav-app-button" delay={getNavbarRevealDelay(navbarItems.length + 1)}>
              <Button aria-label="Get the app" size="icon" className="h-9 w-9 rounded-full border border-border bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground">
                <Bug className="h-4 w-4" aria-hidden="true" />
              </Button>
            </ScrollReveal>
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  aria-label="Open menu"
                  size="icon"
                  variant="ghost"
                  className="h-9 w-9 rounded-full border border-border text-foreground md:hidden"
                >
                  <Menu className="h-4 w-4" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[80vw] max-w-xs">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1">
                  {navbarItems.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(event) => handleNavbarAnchorClick(event, item.href)}
                      className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        item.active
                          ? "bg-primary/15 text-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="relative pt-32 sm:pt-36 pb-20 sm:pb-32 px-4 sm:px-6 overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        {/* Ambient orbs */}
        <div
          className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, var(--brand-glow), transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, var(--brand-glow), transparent 70%)" }}
        />
        {/* Grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-10 sm:gap-12 lg:gap-16 items-center">
          <ScrollReveal className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              <WifiOff className="h-3 w-3" />
              100% OFFLINE · ZERO TRACKING
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Master your money.
              <br />
              <span
                className="bg-clip-text text-transparent inline-block"
                style={{ backgroundImage: "var(--gradient-text)" }}
              >
                Keep it absolute.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl lg:mx-0 mx-auto leading-relaxed">
              A beautifully refined approach to personal finance. Achieve your goals with <span className="text-foreground font-medium">zero cloud sync</span> — complete financial sovereignty, locked behind your biometrics.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="rounded-full h-12 sm:h-14 px-6 sm:px-7 gap-2 text-sm sm:text-base font-semibold"
                style={{ boxShadow: "var(--shadow-glow)" }}
              >
                <a href="#get-app">
                  <Apple className="h-5 w-5" />
                  Download for iOS
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="rounded-full h-12 sm:h-14 px-6 sm:px-7 gap-2 text-sm sm:text-base font-semibold border border-border"
              >
                <a href="#get-app">
                  <Download className="h-5 w-5" />
                  Get on Google Play
                </a>
              </Button>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex flex-wrap items-center gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["S", "M", "E", "J"].map((c, i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full bg-primary/20 border-2 border-background grid place-items-center text-xs font-semibold text-primary"
                    >
                      {c}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-0.5 text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground">4.9 · 12,000+ users</div>
                </div>
              </div>
              <div className="h-8 w-px bg-border hidden sm:block" />
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Lock className="h-3.5 w-3.5 text-primary" /> No account</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Free forever</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Phone mockup with floating cards */}
          <ScrollReveal className="relative flex justify-center lg:justify-end" delay={120}>
            <div
              className="absolute inset-0 blur-3xl opacity-70"
              style={{ background: "radial-gradient(circle at center, var(--brand-glow), transparent 65%)" }}
            />

            <div className="relative">
              <PhoneMockup />
              {/* Floating card: Biometric */}
              <div
                className="absolute -left-2 sm:-left-6 md:-left-14 top-16 sm:top-20 p-2.5 sm:p-3 rounded-xl border border-border backdrop-blur-xl flex items-center gap-2.5 animate-[float_6s_ease-in-out_infinite]"
                style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="h-9 w-9 rounded-lg bg-primary/20 grid place-items-center text-primary">
                  <Fingerprint className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold">Face ID locked</div>
                  <div className="text-[10px] text-muted-foreground">Secure access</div>
                </div>
              </div>

              {/* Floating card: Savings */}
              <div
                className="absolute -right-2 sm:-right-4 md:-right-10 top-36 sm:top-40 p-2.5 sm:p-3 rounded-xl border border-border backdrop-blur-xl flex items-center gap-2.5 animate-[float_7s_ease-in-out_infinite_reverse]"
                style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="h-9 w-9 rounded-lg bg-primary/20 grid place-items-center text-primary">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold">+24% saved</div>
                  <div className="text-[10px] text-muted-foreground">This month</div>
                </div>
              </div>

              {/* Floating card: Offline */}
              <div
                className="absolute -left-2 sm:-left-4 md:-left-12 bottom-20 sm:bottom-24 p-2.5 sm:p-3 rounded-xl border border-border backdrop-blur-xl flex items-center gap-2.5 animate-[float_8s_ease-in-out_infinite]"
                style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="h-9 w-9 rounded-lg bg-primary/20 grid place-items-center text-primary">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold">0 ms sync</div>
                  <div className="text-[10px] text-muted-foreground">Always offline</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <LiveCounter />

      {/* App Screenshots Showcase */}
      <AppScreensShowcase />

      {/* Comparison */}
      <ComparisonTable />

      {/* Features */}
      <section id="features" className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Refined features.
              <br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-text)" }}>Purposefully built.</span>
            </h2>
          </ScrollReveal>
          <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <ScrollReveal
                key={f.title}
                delay={i * 70}
                className="group relative p-6 sm:p-8 rounded-2xl border border-border transition-[transform,box-shadow] hover:-translate-y-1"
                style={{ background: "var(--gradient-card)", boxShadow: "var(--shadow-card)" }}
              >
                <div className="h-11 w-11 rounded-xl bg-primary/15 text-primary grid place-items-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">How it works.</h2>
            <p className="mt-4 text-muted-foreground">Simple to start. Powerful to use. Completely offline.</p>
          </ScrollReveal>
          <div className="mt-16 relative" ref={howLineRef}>
            <div
              className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/60 to-transparent hidden md:block origin-top"
              style={{
                transform: howLineVisible ? undefined : "scaleY(0)",
                animation: howLineVisible ? "draw-line 1.6s cubic-bezier(0.65, 0, 0.35, 1) both" : undefined,
              }}
            />
            <div className="space-y-6">
              {steps.map((s, i) => (
                <ScrollReveal key={s.title} delay={i * 90} className={`md:grid md:grid-cols-2 md:gap-8 items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                  <div className={i % 2 ? "md:text-left" : "md:text-right"}>
                    <div
                      className="step-card inline-block p-6 rounded-2xl border border-border text-left"
                      style={{ background: "var(--gradient-card)" }}
                    >
                      <div className="flex items-center gap-2 text-primary">
                        <s.icon className="step-icon h-5 w-5" />
                        <span className="font-semibold">{s.title}</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground max-w-sm">{s.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex justify-center">
                    <div className="relative">
                      <div
                        className="absolute -inset-2 rounded-full border border-primary/40 border-dashed"
                        style={{ animation: "spin-slow 12s linear infinite" }}
                      />
                      <div
                        className="relative h-10 w-10 rounded-full bg-primary text-primary-foreground grid place-items-center font-semibold"
                        style={{ animation: "glow-pulse 2.4s ease-in-out infinite" }}
                      >
                        {i + 1}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-center">Trusted by privacy enthusiasts.</h2>
          </ScrollReveal>
          <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 90} className="p-6 sm:p-8 rounded-2xl border border-border" style={{ background: "var(--gradient-card)" }}>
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
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-border">
        <div className="max-w-3xl mx-auto mb-24" id="faq">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Frequently asked.</h2>
            <p className="mt-4 text-muted-foreground">Everything you need to know about privacy, pricing and how CashBook works.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl border border-border px-4 sm:px-6 data-[state=open]:border-primary/40"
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
          id="get-app"
          className="scroll-mt-24 max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 md:p-16 text-center border border-primary/30"
          style={{ background: "var(--gradient-hero)", boxShadow: "var(--shadow-glow)" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Own your finances. Literally.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Download CashBook and take back control — no accounts, no servers, no compromise.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="rounded-full h-12 px-6 gap-2">Get started free <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>

      <footer className="py-10 px-4 sm:px-6 border-t border-border text-sm text-muted-foreground">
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
