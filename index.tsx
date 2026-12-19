import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { AnimatedCounter } from "@/components/animated-counter";
import { PricingSection } from "@/components/pricing-section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  CalendarClock,
  Check,
  ChevronRight,
  Eye,
  Factory,
  FileCheck2,
  FileClock,
  Files,
  FileSearch,
  FileWarning,
  Fingerprint,
  HeartPulse,
  History,
  LockKeyhole,
  Menu,
  MessageSquareText,
  MousePointer2,
  ScanLine,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserCheck,
  WandSparkles,
  X,
} from "lucide-react";
import { Brand, LumenMark } from "@/components/brand";
import { Reveal } from "@/components/reveal";
import { DocumentDemo } from "@/components/document-demo";
import { DemoRequestForm } from "@/components/demo-request-form";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  validateSearch: z.object({
    industry: z.string().optional(),
    filter: z.string().optional(),
    query: z.string().optional(),
    billing: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Lumen Vault — Every document, always right. Every change, your call." },
      {
        name: "description",
        content:
          "Lumen Vault provides smart document checks that finds expiring dates, errors and inconsistencies, then waits for your approval before changing anything.",
      },
      { property: "og:title", content: "Lumen Vault — Smart document checks, human decision" },
      {
        property: "og:description",
        content:
          "Every document, always right. Every change, your call. Discover human-in-the-loop document intelligence for any industry.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const problems = [
  {
    icon: FileClock,
    number: "01",
    title: "Dates that quietly expire",
    copy: "Licenses, certifications and contracts approach their deadlines without a clear owner or warning.",
    detail: "Expiry detection",
  },
  {
    icon: FileWarning,
    number: "02",
    title: "Details that don’t belong",
    copy: "Incorrect entries and conflicting information hide in plain sight until they become costly mistakes.",
    detail: "Error detection",
  },
  {
    icon: Files,
    number: "03",
    title: "Paperwork without a pulse",
    copy: "Critical knowledge is scattered across folders, inboxes and filing cabinets, impossible to see as a whole.",
    detail: "Document clarity",
  },
];

const steps = [
  {
    icon: ScanLine,
    number: "01",
    title: "Scan",
    copy: "Lumen reads documents across your folders and systems, finding the details that matter.",
  },
  {
    icon: FileSearch,
    number: "02",
    title: "Flag",
    copy: "It surfaces expiring dates, mismatched entries and information that needs a second look.",
  },
  {
    icon: MessageSquareText,
    number: "03",
    title: "Explain",
    copy: "You see what was found, where it came from and the reasoning behind every suggestion.",
  },
  {
    icon: UserCheck,
    number: "04",
    title: "You Approve",
    copy: "Nothing changes on its own. A person reviews the suggestion and makes the final call.",
  },
];

const industries = [
  {
    icon: HeartPulse,
    name: "Hospitals",
    sample: "Hospital",
    copy: "Keep credentials, policies and compliance records current while protecting sensitive workflows.",
    tags: ["Credentials", "Policies", "Compliance"],
  },
  {
    icon: ShoppingBag,
    name: "Retail Stores",
    sample: "Retail store",
    copy: "Stay ahead of supplier agreements, operating licenses and store documentation.",
    tags: ["Supplier files", "Licenses", "Contracts"],
  },
  {
    icon: Factory,
    name: "Factories & Machinery",
    sample: "Factory",
    copy: "Catch expiring inspections and inconsistencies across equipment and safety records.",
    tags: ["Inspections", "Safety", "Maintenance"],
  },
  {
    icon: Store,
    name: "Local Shops",
    sample: "Local shop",
    copy: "Bring calm to permits, leases and everyday paperwork—without an admin department.",
    tags: ["Permits", "Leases", "Records"],
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const updateView = (key: "industry" | "filter" | "query" | "billing", value: string) => {
    void navigate({
      search: (previous) => ({ ...previous, [key]: value }),
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <div
      className={cn("min-h-screen bg-background text-foreground", motionPaused && "motion-paused")}
    >
      <header className="sticky top-0 z-50 border-b border-glass-border bg-background/85 backdrop-blur-xl">
        <div className="page-shell flex h-[68px] items-center justify-between gap-3">
          <a href="#top" aria-label="Lumen Vault home" onClick={() => setMenuOpen(false)}>
            <Brand />
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <a className="nav-link" href="#problem">
              Features
            </a>
            <a className="nav-link" href="#how">
              How it works
            </a>
            <a className="nav-link" href="#demo">
              Live demo
            </a>
            <a className="nav-link" href="#pricing">
              Pricing
            </a>
          </nav>
          <div className="ml-auto shrink-0 lg:ml-0">
            <Button
              asChild
              className="h-9 rounded-lg bg-primary px-3 text-[10px] sm:h-10 sm:px-5 sm:text-xs text-primary-foreground hover:bg-primary-soft"
            >
              <a href="#contact">
                Request Demo <ArrowUpRight className="hidden sm:block" />
              </a>
            </Button>
          </div>
          <button
            type="button"
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-glass-border text-foreground lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav
            className="border-t border-glass-border bg-background px-6 py-5 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-xl flex-col gap-1">
              {[
                ["How it works", "#how"],
                ["Live demo", "#demo"],
                ["Industries", "#industries"],
                ["Trust & control", "#trust"],
                ["Pricing", "#pricing"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-glass-border py-4 text-sm text-foreground"
                >
                  {label}
                  <ChevronRight className="size-4 text-primary" />
                </a>
              ))}
              <Button asChild className="mt-4 h-11 rounded-full bg-primary text-primary-foreground">
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  Request a demo <ArrowRight />
                </a>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section
          id="top"
          className="hero-scene product-hero relative flex items-center py-20 lg:min-h-[700px] lg:py-24"
        >
          <div className="hero-grid absolute inset-0" />
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="page-shell relative grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="max-w-2xl">
              <div className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/7 px-4 py-1.5 text-primary">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                <span className="font-script text-[clamp(1.1rem,2vw,1.35rem)] leading-[1.5]">
                  Human in the loop. Always.
                </span>
              </div>
              <h1 className="hero-enter hero-delay-1 mt-6 font-display text-[clamp(2.15rem,4.2vw,3.65rem)] leading-[1.15] font-medium tracking-[-0.025em] text-balance text-foreground">
                Every document,
                <br />
                <span className="script-accent text-gold-gradient">always right.</span>
                <br />
                Every change, <span className="inline-block">your call.</span>
              </h1>
              <p className="hero-enter hero-delay-2 mt-6 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
                Lumen Vault watches over your documents, finds what needs attention and explains the
                fix.
              </p>
              <div className="hero-enter hero-delay-3 mt-7 grid gap-3 sm:grid-cols-[auto_1fr]">
                <Button
                  asChild
                  size="lg"
                  className="min-h-12 h-auto rounded-lg bg-primary px-5 py-3 text-xs text-primary-foreground shadow-gold hover:bg-primary-soft"
                >
                  <a href="#contact">
                    Request your demo <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="min-h-12 h-auto rounded-lg border-glass-border bg-glass px-4 py-3 text-xs text-foreground backdrop-blur-md hover:bg-secondary"
                >
                  <a href="#demo">
                    See human approval in action <ArrowDown className="size-4" />
                  </a>
                </Button>
              </div>
              <button
                type="button"
                onClick={() => setMotionPaused((paused) => !paused)}
                className="mt-5 text-[10px] text-muted-foreground underline underline-offset-4"
              >
                {motionPaused ? "Resume ambient motion" : "Pause ambient motion"}
              </button>
              <p className="mt-4 text-xs text-foreground">The AI suggests. You decide.</p>
              <div className="hero-enter hero-delay-3 mt-5 flex flex-wrap gap-x-5 gap-y-3 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Check className="size-3.5 text-primary" /> No automatic edits
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="size-3.5 text-primary" /> Clear explanations
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="size-3.5 text-primary" /> Complete audit trail
                </span>
              </div>
            </div>
            <div className="hero-enter hero-delay-2 relative mx-auto w-full max-w-[560px] lg:mx-0">
              <HeroVault />
            </div>
          </div>
          <a
            href="#problem"
            aria-label="Scroll to discover Lumen Vault"
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] tracking-[0.22em] text-muted-foreground uppercase lg:flex"
          >
            <span>Discover</span>
            <ArrowDown className="size-3.5 animate-bounce text-primary" />
          </a>
        </section>

        <section
          className="border-y border-glass-border bg-secondary/20 py-5"
          aria-label="Industries served"
        >
          <div className="page-shell flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:justify-between">
            <span className="text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
              One guardian. Every kind of work.
            </span>
            <div className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-xs text-foreground/70 sm:gap-x-10">
              <span>Healthcare</span>
              <span>Retail</span>
              <span>Manufacturing</span>
              <span>Local business</span>
            </div>
          </div>
        </section>

        <section id="problem" className="section-space relative">
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="The hidden cost of paperwork"
                title={
                  <>
                    Documents don’t fail loudly.
                    <br />
                    <span className="script-accent text-gold-gradient">They fail quietly.</span>
                  </>
                }
                copy="An expired license. A mistyped date. A missing certificate. Small details become big problems when nobody sees them in time."
              />
            </Reveal>
            <div className="bento-grid mt-10 grid gap-4 md:grid-cols-12">
              {problems.map((problem, index) => (
                <Reveal
                  key={problem.title}
                  delay={index * 100}
                  className={index === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}
                >
                  <article
                    className={cn(
                      "luxury-card group relative flex h-full flex-col rounded-2xl border border-glass-border bg-glass p-6 sm:p-8",
                      index === 0 && "bg-primary/5",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="icon-frame grid size-11 place-items-center rounded-xl border border-primary/20 bg-primary/7 text-primary">
                        <problem.icon className="size-5" />
                      </span>
                      <span className="font-label text-xs font-extrabold text-primary/75">
                        {problem.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl leading-snug">{problem.detail}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                      {problem.copy}
                    </p>
                    {index === 0 && (
                      <div className="mt-8 rounded-xl border border-glass-border bg-background/40 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-semibold">Operating License</span>
                          <span className="rounded-full border border-warning/20 bg-warning/8 px-2.5 py-1 text-[10px] text-warning">
                            12 days left
                          </span>
                        </div>
                        <div className="relative mt-6 flex items-center gap-3">
                          <CalendarClock className="size-5 shrink-0 text-primary" />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs text-muted-foreground">
                              Expiry detected · Renewal available
                            </p>
                            <div className="step-progress mt-3">
                              <span />
                            </div>
                          </div>
                        </div>
                        <p className="mt-5 border-t border-glass-border pt-4 text-xs text-foreground">
                          Waiting for a human decision
                        </p>
                      </div>
                    )}
                    <p className="mt-6 text-xs text-primary">{problem.title}</p>
                  </article>
                </Reveal>
              ))}
              {[
                {
                  icon: UserCheck,
                  title: "Approval before action",
                  copy: "Rejecting a suggestion leaves the original untouched.",
                },
                {
                  icon: History,
                  title: "A complete audit trail",
                  copy: "See the finding, the explanation and the decision.",
                },
                {
                  icon: Fingerprint,
                  title: "Privacy by design",
                  copy: "Controlled access and careful handling at every step.",
                },
              ].map((feature, index) => (
                <Reveal key={feature.title} delay={150 + index * 100} className="md:col-span-4">
                  <article className="luxury-card h-full rounded-2xl border border-glass-border bg-glass p-6">
                    <feature.icon className="size-5 text-primary" />
                    <h3 className="mt-4 text-sm font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="how"
          className="section-space relative border-y border-glass-border bg-secondary/15"
        >
          <div className="absolute inset-0 radial-fade" />
          <div className="page-shell relative">
            <Reveal>
              <SectionHeading
                align="center"
                eyebrow="Clarity in four steps"
                title={
                  <>
                    Intelligence that knows
                    <br />
                    <span className="script-accent text-gold-gradient">when to wait.</span>
                  </>
                }
                copy="From first scan to final decision, Lumen Vault makes every step visible—and keeps you in control."
              />
            </Reveal>
            <div className="timeline relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
              <div className="timeline-line absolute top-6 right-[12%] left-[12%] hidden h-px bg-glass-border md:block" />
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 100}>
                  <article className="group relative grid grid-cols-[48px_minmax(0,1fr)] items-start gap-5 md:block">
                    <span className="relative z-10 grid size-12 place-items-center rounded-full border border-primary/30 bg-background text-primary shadow-gold transition-all group-hover:border-primary">
                      <step.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="mt-0 flex items-center gap-3 md:mt-6">
                        <span className="font-label text-[10px] font-extrabold text-primary">
                          {step.number}
                        </span>
                        <h3 className="font-display text-2xl leading-snug">{step.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.copy}</p>
                      <div className="step-progress mt-5" aria-hidden="true">
                        <span style={{ transitionDelay: `${index * 180}ms` }} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={250}>
              <div className="mx-auto mt-12 flex max-w-2xl items-center justify-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-5 py-3 text-center text-xs text-foreground sm:text-sm">
                <LockKeyhole className="size-4 shrink-0 text-primary" /> The checks are automatic.
                The last word is always human.
              </div>
            </Reveal>
          </div>
        </section>

        <section id="demo" className="section-space relative">
          <div className="demo-glow absolute top-1/3 left-1/2 -translate-x-1/2" />
          <div className="page-shell relative">
            <Reveal>
              <SectionHeading
                align="center"
                eyebrow="Try the approval flow"
                title={
                  <>
                    A clear suggestion.
                    <br />
                    <span className="script-accent text-gold-gradient">You make the decision.</span>
                  </>
                }
                copy="Choose your industry, find a document and review the suggestion. Approve to update it, or reject to leave the original untouched."
              />
            </Reveal>
            <Reveal delay={120} className="mt-12">
              <DocumentDemo
                {...(search.industry ? { industry: search.industry } : {})}
                {...(search.filter ? { filter: search.filter } : {})}
                {...(search.query ? { query: search.query } : {})}
                onViewChange={updateView}
              />
            </Reveal>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MousePointer2 className="size-3.5 text-primary" /> Fully interactive
              </span>
              <span className="inline-flex items-center gap-2">
                <Eye className="size-3.5 text-primary" /> Explainable findings
              </span>
              <span className="inline-flex items-center gap-2">
                <History className="size-3.5 text-primary" /> Every decision logged
              </span>
            </div>
          </div>
        </section>

        <section
          id="industries"
          className="section-space border-y border-glass-border bg-secondary/15"
        >
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Made for the real world"
                title={
                  <>
                    Wherever documents matter,
                    <br />
                    <span className="script-accent text-gold-gradient">Lumen keeps watch.</span>
                  </>
                }
                copy="From a single shop floor to a hospital network, the same careful intelligence adapts to the documents your work depends on."
              />
            </Reveal>
            <Reveal delay={100} className="mt-10">
              <Tabs
                value={
                  industries.find((item) => item.sample === search.industry)?.sample ?? "Hospital"
                }
                onValueChange={(value) => updateView("industry", value)}
              >
                <TabsList
                  aria-label="Industry overview"
                  className="grid h-auto w-full grid-cols-2 gap-2 rounded-none border-b border-glass-border bg-transparent p-0 pb-3 md:grid-cols-4"
                >
                  {industries.map((industry) => (
                    <TabsTrigger
                      key={industry.name}
                      value={industry.sample}
                      className="justify-start gap-3 rounded-lg px-4 py-4 text-xs data-[state=active]:bg-primary/8 data-[state=active]:text-primary"
                    >
                      <industry.icon className="size-5 shrink-0" />
                      {industry.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {industries.map((industry) => (
                  <TabsContent
                    key={industry.name}
                    value={industry.sample}
                    className="decision-card mt-6 rounded-2xl border border-glass-border bg-glass p-6 sm:p-9"
                  >
                    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl leading-snug">{industry.name}</h3>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                          {industry.copy}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {industry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-glass-border px-3 py-1.5 text-[10px] text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button asChild variant="outline" className="min-h-11 rounded-lg text-xs">
                        <a href="#demo">
                          Review sample documents <ArrowRight />
                        </a>
                      </Button>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </Reveal>
          </div>
        </section>

        <section id="trust" className="section-space relative">
          <div className="page-shell grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Trust & control"
                  title={
                    <>
                      Intelligent review.
                      <br />
                      <span className="script-accent text-gold-gradient">Human authority.</span>
                    </>
                  }
                  copy="Lumen Vault is built around a simple boundary: intelligence can recommend, but only people can decide."
                />
                <div className="mt-9 space-y-7">
                  <TrustItem
                    icon={UserCheck}
                    title="Approval before action"
                    copy="Every proposed change waits for a named person. Rejecting a suggestion leaves the original untouched."
                  />
                  <TrustItem
                    icon={History}
                    title="A complete audit trail"
                    copy="See the finding, the explanation and the decision—who made it, what changed and when."
                  />
                  <TrustItem
                    icon={Fingerprint}
                    title="Privacy by design"
                    copy="Your documents stay protected with controlled access and careful handling at every step."
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="audit-card relative rounded-2xl border border-glass-border bg-glass p-5 shadow-2xl backdrop-blur-xl sm:p-7">
                <div className="absolute -inset-px -z-10 rounded-2xl bg-linear-to-br from-primary/15 to-transparent blur-sm" />
                <div className="flex items-center justify-between border-b border-glass-border pb-5">
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Example decision history
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      Business License · LUM-2048
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-[10px] text-success">
                    <ShieldCheck className="size-3" /> Protected
                  </span>
                </div>
                <div className="relative mt-6 space-y-0">
                  <div className="absolute top-3 bottom-8 left-[15px] w-px bg-glass-border" />
                  <AuditEvent
                    icon={ScanLine}
                    title="Document scanned"
                    copy="Lumen identified an approaching expiry."
                    meta="09:41 · System"
                  />
                  <AuditEvent
                    icon={BrainCircuit}
                    title="Suggestion explained"
                    copy="Renewal certificate matched to the current license."
                    meta="09:41 · System"
                  />
                  <AuditEvent
                    icon={UserCheck}
                    title="Change approved"
                    copy="Expiry date updated to 18 January 2028."
                    meta="09:44 · Sample reviewer"
                    active
                  />
                </div>
                <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
                  <div className="flex gap-3">
                    <LockKeyhole className="mt-0.5 size-4 shrink-0 text-primary" />
                    <p className="text-[11px] leading-5 text-muted-foreground">
                      <span className="font-semibold text-foreground">
                        A record you can stand behind.
                      </span>{" "}
                      Every action is attributable, reviewable and easy to export.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <PricingSection
          billing={search.billing ?? "monthly"}
          onChange={(value) => updateView("billing", value)}
        />

        <section id="contact" className="section-space relative overflow-hidden">
          <div className="contact-glow absolute top-1/4 left-0" />
          <div className="page-shell relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <div>
                <p className="eyebrow">Your documents, in a new light</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.85rem)] leading-[1.3] text-balance text-foreground">
                  Let’s make every document{" "}
                  <span className="script-accent text-gold-gradient">worthy of your trust.</span>
                </h2>
                <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">
                  See Lumen Vault on the documents that matter to your organization. We’ll tailor
                  the conversation to your industry, your workflow and your rules.
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    "A personalized walkthrough",
                    "Your document challenges, mapped",
                    "No automatic edits—ever",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                      <span className="grid size-6 place-items-center rounded-full bg-primary/10 text-primary">
                        <Check className="size-3.5" />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <DemoRequestForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-glass-border bg-secondary/20">
        <div className="page-shell py-12 sm:py-14">
          <div className="grid gap-10 border-b border-glass-border pb-10 md:grid-cols-[2fr_1fr_1fr]">
            <div>
              <a href="#top" aria-label="Back to the top">
                <Brand />
              </a>
              <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
                Smart document checks with a human heartbeat. Every document, always right. Every
                change, your call.
              </p>
            </div>
            <div>
              <p className="footer-heading">Explore</p>
              <div className="mt-4 flex flex-col items-start gap-3">
                <a className="footer-link" href="#how">
                  How it works
                </a>
                <a className="footer-link" href="#demo">
                  Interactive demo
                </a>
                <a className="footer-link" href="#industries">
                  Industries
                </a>
              </div>
            </div>
            <div>
              <p className="footer-heading">Lumen Vault</p>
              <div className="mt-4 flex flex-col items-start gap-3">
                <a className="footer-link" href="#trust">
                  Trust & control
                </a>
                <a className="footer-link" href="#pricing">
                  Pricing
                </a>
                <a className="footer-link" href="#contact">
                  Request a demo
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-7 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Lumen Vault. Clarity, under your control.</p>
            <p className="inline-flex items-center gap-2">
              <LumenMark className="size-4 text-primary" /> Human in the loop. Always.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HeroVault() {
  return (
    <div className="hero-vault relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-12 rounded-full bg-primary/8 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-glass shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-glass-border px-5 py-4">
          <div className="flex items-center gap-2">
            <LumenMark className="size-5 text-primary" />
            <span className="text-xs font-semibold text-foreground">Lumen Vault</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[10px] text-success">
            <span className="size-1.5 rounded-full bg-success" /> Guardian active
          </span>
        </div>
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <p className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
              Sample document health
            </p>
            <span className="text-[10px] text-muted-foreground">Illustrative data</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              ["128", "Reviewed"],
              ["03", "Flagged"],
              ["01", "Your decision"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={cn(
                  "rounded-xl border p-3",
                  index === 2
                    ? "border-primary/25 bg-primary/8"
                    : "border-glass-border bg-background/30",
                )}
              >
                <p className="font-label text-2xl font-extrabold tracking-[-0.04em] text-foreground">
                  <AnimatedCounter value={Number(value)} />
                </p>
                <p className="mt-1 text-[8px] text-muted-foreground sm:text-[9px]">{label}</p>
              </div>
            ))}
          </div>
          <div className="relative mt-5 overflow-hidden rounded-xl border border-warning/25 bg-warning/5 p-4">
            <div className="scan-beam" />
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-warning/10 text-warning">
                <CalendarClock className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate text-xs font-semibold text-foreground">
                    Operating License
                  </p>
                  <span className="shrink-0 rounded-full bg-warning/10 px-2 py-1 text-[9px] text-warning">
                    12 days left
                  </span>
                </div>
                <p className="mt-1.5 text-[10px] leading-4 text-muted-foreground">
                  Expiry detected · Renewal available
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center gap-2 text-[10px] font-semibold text-primary">
              <WandSparkles className="size-3.5" /> Suggestion ready
            </div>
            <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
              Update the expiry date using the verified renewal certificate.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary text-[10px] font-bold text-primary-foreground">
                <Check className="size-3" /> Approve
              </span>
              <span className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-glass-border text-[10px] text-muted-foreground">
                <X className="size-3" /> Reject
              </span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-primary/15 bg-background/30 p-3 text-[10px] text-muted-foreground">
            <LockKeyhole className="size-3 text-primary" /> Waiting for a human decision
          </div>
        </div>
      </div>
      <div className="float-chip absolute right-0 -bottom-6 flex items-center gap-3 rounded-xl border border-glass-border bg-popover/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-3">
        <span className="grid size-8 place-items-center rounded-full bg-success/10 text-success">
          <BadgeCheck className="size-4" />
        </span>
        <div>
          <p className="text-[10px] font-semibold text-foreground">You stay in control</p>
          <p className="mt-0.5 text-[8px] text-muted-foreground">No approval. No change.</p>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>
      <h2 className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.85rem)] leading-[1.25] font-medium tracking-[-0.02em] text-balance text-foreground">
        {title}
      </h2>
      <p
        className={cn(
          "mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base",
          align === "center" && "mx-auto",
        )}
      >
        {copy}
      </p>
    </div>
  );
}

function TrustItem({
  icon: Icon,
  title,
  copy,
}: {
  icon: typeof UserCheck;
  title: string;
  copy: string;
}) {
  return (
    <div className="flex gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/7 text-primary">
        <Icon className="size-4" />
      </span>
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
      </div>
    </div>
  );
}

function AuditEvent({
  icon: Icon,
  title,
  copy,
  meta,
  active = false,
}: {
  icon: typeof ScanLine;
  title: string;
  copy: string;
  meta: string;
  active?: boolean;
}) {
  return (
    <div className="relative flex gap-4 pb-7">
      <span
        className={cn(
          "z-10 grid size-8 shrink-0 place-items-center rounded-full border",
          active
            ? "border-success/30 bg-success/10 text-success"
            : "border-glass-border bg-popover text-primary",
        )}
      >
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-semibold text-foreground">{title}</p>
          <span className="shrink-0 text-[9px] text-muted-foreground">{meta}</span>
        </div>
        <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">{copy}</p>
      </div>
    </div>
  );
}
