import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Sparkles,
  ShieldCheck,
  Zap,
  Building2,
  Calendar,
  Clock,
  ArrowUpRight,
  Database,
  Cpu,
  Workflow,
  Factory,
  Truck,
  Check,
  X,
  HelpCircle,
} from "lucide-react";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { useSEO } from "@/hooks/useSEO";
import { bookingUrl } from "@/lib/links";
import {
  allCommercialPages,
  generateCommercialSchemas,
  getCommercialPage,
} from "@/lib/commercial-seo-pages";

function FAQAccordionItem({
  q,
  a,
  defaultOpen = false,
}: {
  q: string;
  a: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border/70 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-4 py-5 text-left text-sm font-bold text-foreground transition-colors hover:text-primary sm:text-base cursor-pointer"
        aria-expanded={open}
      >
        <span className="leading-snug">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 mt-0.5 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="pb-6 pr-4 text-xs leading-relaxed text-muted-foreground sm:text-sm animate-rise">
          {a}
        </div>
      )}
    </div>
  );
}

export default function CommercialSeoPage() {
  const { pathname } = useLocation();
  const matchedPage = getCommercialPage(pathname);
  const defaultPage = allCommercialPages[0]!;
  const page = matchedPage ?? defaultPage;

  const canonical = page.seo.canonical;
  const schemas = generateCommercialSchemas(page);

  useSEO({
    title: page.seo.metaTitle,
    description: page.seo.metaDescription,
    keywords: page.seo.keywords,
    canonical,
    jsonLd: schemas,
  });

  // If unknown path, route to main custom enterprise software page
  if (!matchedPage) {
    return <Navigate to="/custom-enterprise-software-development-india/" replace />;
  }

  const relatedPages = page.relatedPaths
    .map((path) => allCommercialPages.find((item) => item.path === path))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <SiteHeader />

      <main className="overflow-x-hidden">
        {/* ── 1. Breadcrumb & Status Bar ────────────────────────────────────────── */}
        <div className="border-b border-border/50 bg-secondary/30">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs text-muted-foreground sm:px-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-medium">
              <Link to="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
              <span>/</span>
              <Link
                to={
                  page.cluster === "ai-automation"
                    ? "/ai-automation-company-india/"
                    : "/custom-enterprise-software-development-india/"
                }
                className="transition-colors hover:text-foreground"
              >
                {page.cluster === "ai-automation" ? "AI Automation" : "Enterprise Software"}
              </Link>
              <span>/</span>
              <span className="font-semibold text-foreground truncate max-w-[200px] sm:max-w-none">
                {page.eyebrow}
              </span>
            </nav>
            <div className="flex items-center gap-2">
              {page.isPriorityPillar && page.priorityRank && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/80 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                  Priority #{page.priorityRank}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                {page.searchIntent} Intent
              </span>
            </div>
          </div>
        </div>

        {/* ── 2. Hero Section ──────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-card/50 to-background py-14 sm:py-24">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-1/2 h-[30rem] w-[30rem] rounded-full bg-primary/5 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Building2 className="h-3.5 w-3.5" />
              {page.eyebrow}
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl text-foreground">
              {page.h1Title}
            </h1>

            <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-foreground/90 sm:text-xl">
              {page.openingHook}
            </p>

            <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-base">
              {page.quickSummary}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm"
              >
                {page.cta.buttonText}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/unified-business-operations-platform/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:text-sm"
              >
                Explore Yesp One Platform
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid gap-3 border-t border-border/60 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "100% Source Code & IP Ownership",
                "Zero Per-User Licensing Fees",
                "Discover → Design → Build → Integrate → Scale",
                "Direct Architect Access · Erode · Coimbatore · Bengaluru",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-xs font-semibold text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. GEO Direct Answers Layer (For AI & Search Engines) ───────────── */}
        <section className="border-b border-border/60 bg-secondary/30 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl border border-primary/30 bg-card p-6 shadow-card sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" /> GEO Direct Answers
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">
                    Executive Operational Overview &amp; Direct Answers
                  </h2>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
                  Verified Knowledge Graph
                </span>
              </div>

              {/* What Yesp Does Direct Quote Box */}
              <div className="mt-6 rounded-2xl border border-border bg-background p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  What does Yesp Corporation do?
                </p>
                <blockquote className="mt-2 text-sm font-semibold leading-relaxed text-foreground sm:text-base border-l-2 border-primary pl-3">
                  "{page.directAnswerBlock.whatYespDoes}"
                </blockquote>
              </div>

              {/* Key Search/GEO Questions Grid */}
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {page.directAnswerBlock.keyQuestions.map((item) => (
                  <article
                    key={item.q}
                    className="rounded-2xl border border-border bg-background p-5 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-foreground leading-snug flex items-start gap-2">
                        <HelpCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {item.q}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.a}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. Core Business Problems Solved ─────────────────────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Operational Challenges Solved
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Eliminate Operational Lag &amp; Expensive SaaS Bloat
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed sm:text-base">
              Growing companies struggle when critical operational workflows are constrained by
              inflexible software, spreadsheet silos, and high per-user subscription fees.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {page.problemsSolved.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-destructive/10 text-destructive font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
                <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-3.5">
                  <p className="text-[11px] font-bold text-primary">Yesp Impact:</p>
                  <p className="mt-0.5 text-xs font-semibold text-foreground">{item.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. Systems & Architecture We Build ───────────────────────────────── */}
        <section className="border-y border-border/60 bg-secondary/20 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Systems We Engineer
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
                  Core Enterprise Software &amp; Automated Systems
                </h2>
              </div>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                Discuss Architecture Scope <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {page.systemsBuilt.map((sys, idx) => {
                const icons = [Database, Cpu, Layers];
                const SysIcon = icons[idx % icons.length] || Database;
                return (
                  <div
                    key={sys.title}
                    className="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <SysIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-lg font-extrabold text-foreground">{sys.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {sys.desc}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-border/60 pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                        Core Capabilities
                      </p>
                      <ul className="space-y-1.5">
                        {sys.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs font-semibold text-foreground"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 6. Deep Technical Modules (ERP/CRM, Workflow, AI) ────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Full-Stack Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Integrated ERP, Workflow &amp; AI Agent Architecture
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Every system we build bridges data, workflows, and intelligence across your entire
              operational landscape.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {/* Module 1: ERP & CRM */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Database className="h-4 w-4" /> ERP &amp; CRM Architecture
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-foreground">
                  {page.erpCrmIntegration.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {page.erpCrmIntegration.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-border/60 pt-4">
                  {page.erpCrmIntegration.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs font-medium text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Module 2: Workflow Automation */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Workflow className="h-4 w-4" /> Workflow Automation
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-foreground">
                  {page.workflowAutomation.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {page.workflowAutomation.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-border/60 pt-4">
                  {page.workflowAutomation.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs font-medium text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Module 3: AI Agents */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Cpu className="h-4 w-4" /> Autonomous AI Agents
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-foreground">
                  {page.aiAgentIntegration.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {page.aiAgentIntegration.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-border/60 pt-4">
                  {page.aiAgentIntegration.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs font-medium text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. Industry Focus & Real-World Use Cases ─────────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/30 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Industry Applications
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
                Engineered for High-Consequence Operations
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Factory className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-foreground">
                    {page.industryUseCases.manufacturing.title}
                  </h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {page.industryUseCases.manufacturing.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs font-medium text-foreground sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Truck className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-foreground">
                    {page.industryUseCases.supplyChainLogistics.title}
                  </h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {page.industryUseCases.supplyChainLogistics.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs font-medium text-foreground sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 8. Custom Software vs Generic SaaS Comparison ────────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Architectural Decision
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Why Custom Software vs Generic SaaS
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed sm:text-base">
              Evaluate the critical differences in total cost of ownership, operational alignment,
              and data ownership.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-border/80 bg-secondary/50 font-bold uppercase tracking-wider text-muted-foreground text-[11px]">
                  <tr>
                    <th className="p-4 sm:p-5 w-1/4">Evaluation Factor</th>
                    <th className="p-4 sm:p-5 w-3/8 text-primary bg-primary/5">
                      Yesp Custom Enterprise Approach
                    </th>
                    <th className="p-4 sm:p-5 w-3/8">Generic Off-The-Shelf SaaS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {page.customVsSaasComparison.map((row) => (
                    <tr key={row.feature} className="transition-colors hover:bg-secondary/20">
                      <td className="p-4 sm:p-5 font-bold text-foreground">{row.feature}</td>
                      <td className="p-4 sm:p-5 font-medium text-foreground bg-primary/5">
                        <div className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{row.customApproach}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 text-muted-foreground">
                        <div className="flex items-start gap-2">
                          <X className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                          <span>{row.genericSaas}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── 9. Yesp 5-Step Delivery Standard ─────────────────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/20 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Engineering Standard
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
                Discover → Design → Build → Integrate → Scale
              </h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Our structured 5-phase delivery model ensures predictability, architectural rigor,
                and zero operational disruption.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {page.methodologySteps.map((step) => (
                <div
                  key={step.name}
                  className="rounded-3xl border border-border bg-card p-5 shadow-card flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-extrabold text-primary">{step.step}</span>
                    <h3 className="mt-2 text-base font-extrabold text-foreground">{step.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 10. Security, Governance & Architecture ──────────────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Enterprise Governance
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Cloud Security, RBAC &amp; High Availability
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {page.securityAndArchitecture.map((sec) => (
              <div
                key={sec.title}
                className="rounded-3xl border border-border bg-card p-6 shadow-card"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-extrabold text-foreground">{sec.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{sec.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 11. Real-World Case Study / Proof Point ──────────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/30 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl bg-card border border-border p-6 sm:p-10 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    Verified Case Study
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold sm:text-3xl text-foreground">
                    {page.caseStudy.client}
                  </h2>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {page.caseStudy.industry}
                </span>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-border bg-background p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-destructive">
                    The Challenge
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {page.caseStudy.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Yesp Solution
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {page.caseStudy.solution}
                  </p>
                </div>
                <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Quantifiable Impact
                  </p>
                  <p className="mt-2 text-xs font-semibold leading-relaxed text-foreground">
                    {page.caseStudy.result}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 12. Interactive FAQ Accordion ────────────────────────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Everything You Need to Know
            </h2>
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
            <div className="divide-y divide-border/60">
              {page.faqs.map((faq, idx) => (
                <FAQAccordionItem key={faq.q} q={faq.q} a={faq.a} defaultOpen={idx === 0} />
              ))}
            </div>
          </div>
        </section>

        {/* ── 13. Related Topical Clusters / Internal Linking ──────────────────── */}
        {relatedPages.length > 0 && (
          <section className="border-t border-border/60 bg-secondary/20 py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Related Technology Capabilities
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map((rel) =>
                  rel ? (
                    <Link
                      key={rel.path}
                      to={rel.path}
                      className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:bg-secondary/40 hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">
                          {rel.eyebrow}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </div>
                      <h3 className="mt-2 text-sm font-extrabold text-foreground group-hover:text-primary transition-colors">
                        {rel.h1Title}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {rel.quickSummary}
                      </p>
                    </Link>
                  ) : null,
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── 14. Discovery Call CTA Section (Exact Target Copy) ───────────────── */}
        <section className="border-t border-border/60 bg-gradient-to-b from-secondary/40 to-background py-14 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl bg-brand p-8 text-primary-foreground shadow-elevated sm:p-12">
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">
                Technology Discovery
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl text-primary-foreground">
                {page.cta.headline}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-95 sm:text-base">
                {page.cta.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-xs font-extrabold text-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  {page.cta.buttonText}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/founder"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-white/20 sm:text-sm"
                >
                  Meet Srinithin Somasundaram <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-4 text-xs opacity-75">{page.cta.subtext}</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
