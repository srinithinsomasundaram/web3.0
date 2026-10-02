import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Mail,
  MapPin,
  Workflow,
  Sparkles,
  ShieldCheck,
  Zap,
  Building2,
  Calendar,
  Clock,
  Quote,
  Flame,
  ArrowUpRight,
  Send,
  FileCheck,
} from "lucide-react";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { useSEO } from "@/hooks/useSEO";
import { bookingUrl } from "@/lib/links";
import { getSapPage, generateSapSchemas, allSapPages } from "@/lib/sap-pages";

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
        className="flex w-full items-start justify-between gap-4 py-5 text-left text-sm font-bold text-foreground transition-colors hover:text-primary sm:text-base"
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

export default function SapPage() {
  const { pathname } = useLocation();
  const matchedPage = getSapPage(pathname);
  const defaultPage = allSapPages[0]!;
  const page = matchedPage ?? defaultPage;

  // Inject comprehensive SEO tags and 8+ JSON-LD schemas
  const schemas = generateSapSchemas(page);
  useSEO({
    title: page.seo.metaTitle,
    description: page.seo.metaDescription,
    keywords: page.seo.keywords,
    canonical: page.seo.canonical,
    jsonLd: schemas,
  });

  const [assessmentCompany, setAssessmentCompany] = useState("");
  const [assessmentLandscape, setAssessmentLandscape] = useState("SAP S/4HANA");
  const [assessmentFocus, setAssessmentFocus] = useState("Procurement & P2P");
  const [assessmentDetails, setAssessmentDetails] = useState("");
  const [assessmentContact, setAssessmentContact] = useState("");

  // If unknown path, route back to main SAP hub
  if (!matchedPage) {
    return <Navigate to="/sap-consulting-india/" replace />;
  }

  const mailtoHref = `mailto:hello@yespstudio.com?subject=${encodeURIComponent(
    page.cta.emailPrefillSubject,
  )}&body=${encodeURIComponent(page.cta.emailPrefillBody)}`;

  const handleAssessmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Free SAP Assessment Request: ${assessmentCompany || page.h1Title}`,
    );
    const body = encodeURIComponent(
      `Hi Srinithin & Yesp SAP Architecture Team,\n\nI would like to request a Free SAP Process & Integration Assessment.\n\nCompany Name: ${assessmentCompany || "Not specified"}\nContact Email / Phone: ${assessmentContact || "Not specified"}\nCurrent SAP Landscape: ${assessmentLandscape}\nPriority Improvement Area: ${assessmentFocus}\nBottlenecks or Key Requirements:\n${assessmentDetails || "General process review"}\n\nPage Reference: ${page.h1Title} (${page.path})\n\nThank you!`,
    );
    window.location.href = `mailto:hello@yespstudio.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <SiteHeader />

      <main className="overflow-x-hidden">
        {/* ── Breadcrumb & Status Bar ────────────────────────────────────────── */}
        <div className="border-b border-border/50 bg-secondary/30">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs text-muted-foreground sm:px-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-medium">
              <Link to="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
              <span>/</span>
              <Link to="/sap-consulting-india/" className="transition-colors hover:text-foreground">
                SAP Consulting
              </Link>
              <span>/</span>
              <span className="font-semibold text-foreground truncate max-w-[200px] sm:max-w-none">
                {page.eyebrow}
              </span>
            </nav>
            <div className="flex items-center gap-2">
              {page.isPriorityPillar && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/80 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                  <Flame className="h-3 w-3 text-primary" /> Priority Pillar #{page.priorityRank}
                </span>
              )}
              <span className="hidden items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground sm:inline-flex">
                <MapPin className="h-3 w-3 text-primary" /> {page.geoContext}
              </span>
            </div>
          </div>
        </div>

        {/* ── Hero Section ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-card/50 to-background py-14 sm:py-24">
          <div className="pointer-events-none absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> {page.eyebrow}
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              {page.h1Title}
            </h1>

            <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-foreground/90 sm:text-xl">
              {page.openingHook}
            </p>

            <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-base">
              {page.quickSummary}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-sm"
              >
                <Calendar className="h-4 w-4" />
                {page.cta.primaryCtaText || "Discuss Your SAP Requirement"}
              </a>
              <a
                href="#assessment"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:px-7 sm:py-4 sm:text-sm shadow-sm"
              >
                {page.cta.secondaryCtaText || "Request an SAP Assessment"}{" "}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Trust Points */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-border/50 pt-8 sm:grid-cols-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-xs font-semibold text-muted-foreground">
                  Direct Senior Architects
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-xs font-semibold text-muted-foreground">
                  Clean Core & BTP First
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-xs font-semibold text-muted-foreground">
                  6–12 Week Sprints
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-xs font-semibold text-muted-foreground">
                  Zero Vendor Lock-In
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── GEO Optimization Block (Direct AI Citation Box) ─────────────── */}
        <section className="border-b border-border/60 bg-secondary/30 py-10 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl border border-primary/30 bg-card p-6 shadow-card sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Quote className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">
                      GEO Direct Answers
                    </span>
                    <h2 className="text-lg font-extrabold sm:text-xl">
                      {page.geoAnswerBlock.heading}
                    </h2>
                  </div>
                </div>
                <span className="rounded-full border border-border bg-secondary/80 px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                  Optimized for AI Overviews & Search Engines
                </span>
              </div>

              <div className="mt-6 space-y-6">
                {page.geoAnswerBlock.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-border/80 bg-background/70 p-5 sm:p-6"
                  >
                    <h3 className="text-sm font-bold text-foreground sm:text-base">
                      {item.question}
                    </h3>
                    <blockquote className="mt-2.5 border-l-2 border-primary pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.directAnswer}
                    </blockquote>
                    {item.technicalDetails && (
                      <p className="mt-3 text-[11px] font-medium text-muted-foreground/80 sm:text-xs">
                        <strong className="text-foreground">Technical Architecture:</strong>{" "}
                        {item.technicalDetails}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 1: Detailed Overview ─────────────────────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Service Overview
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                {page.overview.h2}
              </h2>

              <div className="mt-6 space-y-4 text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-loose">
                {page.overview.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {page.overview.highlightQuote && (
              <div className="rounded-3xl border border-border bg-gradient-to-br from-card via-secondary/20 to-card p-6 shadow-card sm:p-8">
                <Quote className="h-8 w-8 text-primary/40" />
                <p className="mt-4 font-display text-sm font-bold leading-relaxed text-foreground sm:text-base">
                  &ldquo;{page.overview.highlightQuote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-xs font-bold text-primary-foreground">
                    Yesp
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">Srinithin Somasundaram</p>
                    <p className="text-[11px] text-muted-foreground">
                      Founder &amp; Chief Architect, Yesp Corporation
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── Section 2: Challenges We Solve ───────────────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Operational Problems
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                {page.challenges.h2}
              </h2>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                {page.challenges.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2">
              {page.challenges.items.map((challenge, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-card sm:p-7"
                >
                  <div className="flex items-center gap-2.5">
                    <Workflow className="h-5 w-5 text-primary" />
                    <h3 className="text-sm font-extrabold text-foreground sm:text-base">
                      {challenge.title}
                    </h3>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
                    <div>
                      <span className="font-semibold text-destructive/90">Symptom: </span>
                      <span className="text-muted-foreground">{challenge.symptom}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-foreground/80">Business Drag: </span>
                      <span className="text-muted-foreground">{challenge.businessImpact}</span>
                    </div>
                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-foreground">
                      <span className="font-bold text-primary">Yesp Engineering Fix: </span>
                      <span className="text-muted-foreground">{challenge.yespSolution}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 3: Technical Capabilities ────────────────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Capabilities &amp; Architecture
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              {page.capabilities.h2}
            </h2>
            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              {page.capabilities.subtitle}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-4 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-foreground">
              Architectural Guardrails:
            </p>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2 text-xs text-muted-foreground">
              {page.capabilities.architectureNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.capabilities.modules.map((mod, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-sm hover:border-primary/40 transition-colors"
              >
                <div>
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold text-primary">
                    {mod.sapModule}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-foreground sm:text-base">
                    {mod.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {mod.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-border/50 pt-3">
                  <p className="text-[11px] font-bold text-foreground">Key Capabilities:</p>
                  <ul className="mt-1.5 space-y-1 text-[11px] text-muted-foreground">
                    {mod.keyFeatures.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-primary" /> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 4: Implementation Deliverables ───────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Project Roadmap
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                {page.deliverables.h2}
              </h2>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                {page.deliverables.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.deliverables.items.map((deliv, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-extrabold text-primary">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                        <Clock className="h-3 w-3 text-primary" /> {deliv.timeline}
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {deliv.phase}
                    </p>
                    <h3 className="mt-1 text-sm font-extrabold text-foreground sm:text-base">
                      {deliv.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {deliv.deliverable}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 5: Deep-Dive Workflow / Silo Optimization ───────────── */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Workflow Transformation
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              {page.workflowOptimization.h2}
            </h2>
            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              {page.workflowOptimization.description}
            </p>
          </div>

          <div className="mt-8 space-y-4 sm:mt-12">
            {page.workflowOptimization.steps.map((step, idx) => (
              <div
                key={idx}
                className="grid gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm md:grid-cols-[80px_1fr_1.2fr] md:items-center sm:p-6"
              >
                <div className="flex items-center gap-2 md:flex-col md:items-start">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand font-display text-sm font-extrabold text-primary-foreground">
                    {step.stepNumber}
                  </span>
                  <span className="text-xs font-bold text-muted-foreground md:mt-1">
                    {step.stage}
                  </span>
                </div>
                <div className="rounded-2xl border border-border bg-background p-4 text-xs">
                  <p className="font-bold text-destructive">Legacy Bottleneck:</p>
                  <p className="mt-1 text-muted-foreground">{step.currentBottleneck}</p>
                </div>
                <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-xs">
                  <p className="font-bold text-primary">Yesp Optimized Flow:</p>
                  <p className="mt-1 text-foreground">{step.optimizedWorkflow}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 6: Integrations ───────────────────────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Ecosystem Connectivity
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                {page.integrations.h2}
              </h2>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                {page.integrations.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {page.integrations.connections.map((conn, idx) => (
                <div key={idx} className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                    <h3 className="text-sm font-bold text-foreground">{conn.category}</h3>
                    <span className="text-[11px] font-semibold text-primary">{conn.protocol}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {conn.systems.map((sys, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-foreground"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {conn.useCase}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 7: Target Roles & Audience ───────────────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="rounded-3xl border border-border bg-gradient-to-br from-card via-secondary/20 to-card p-6 shadow-card sm:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Strategic Alignment
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {page.audience.h2}
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Target Decision Makers
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                  {page.audience.targetRoles.map((role, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Company Profiles
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                  {page.audience.companyProfiles.map((comp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Expected Business Outcomes
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                  {page.audience.keyOutcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" />
                      <span className="font-semibold text-foreground">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 8: Implementation Approach ───────────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Execution Model
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                {page.implementationApproach.h2}
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.implementationApproach.steps.map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-extrabold text-primary">
                      Step {st.number}
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-foreground">{st.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {st.description}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-border/60 pt-3">
                    <p className="text-[11px] font-bold text-primary">Deliverable:</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{st.output}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 9: Why Yesp vs Legacy Consultancies ─────────────────── */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              The Yesp Difference
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              {page.whyYesp.h2}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {page.whyYesp.differentiators.map((diff, idx) => (
              <div key={idx} className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <h3 className="text-sm font-extrabold text-foreground sm:text-base">
                  {diff.title}
                </h3>
                <div className="mt-4 space-y-3 text-xs sm:text-sm">
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-3">
                    <span className="font-bold text-primary">Yesp Delivery: </span>
                    <span className="text-foreground">{diff.yespWay}</span>
                  </div>
                  <div className="rounded-xl border border-border bg-background p-3">
                    <span className="font-bold text-muted-foreground">Legacy Consulting: </span>
                    <span className="text-muted-foreground">{diff.traditionalWay}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 10: Topic Authority & Silo Links ─────────────────────── */}
        <section className="border-t border-border/60 bg-secondary/30 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Topic Authority &amp; Related Silo
                </p>
                <h2 className="text-xl font-extrabold sm:text-2xl">{page.siloLinks.h2}</h2>
              </div>
              <span className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-muted-foreground border border-border">
                {page.siloLinks.siloName}
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {page.siloLinks.links.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.path}
                  className="group rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:bg-secondary/40 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      {link.title}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {link.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── High-Intent Conversion Offer: Process & Integration Assessment ──── */}
        <section
          id="assessment"
          className="scroll-mt-20 border-t border-border/70 bg-gradient-to-b from-secondary/40 via-card to-secondary/30 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
              {/* Left Column: Offer Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
                  <Flame className="h-3.5 w-3.5 text-primary" /> Already Using SAP?
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
                  Get a Free SAP Process &amp; Integration Assessment
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Tell us about your SAP landscape, transformation goals, integration needs, or
                  support requirements. Our team will review your requirement and recommend the
                  right engagement approach.
                </p>

                <div className="space-y-3.5 pt-2">
                  <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-background/80 p-4 shadow-sm">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-xs font-bold text-foreground sm:text-sm">
                        Clean Core &amp; Custom Code Audit
                      </h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Identify obsolete Z-code, user exits, and migration blockers to prepare for
                        seamless S/4HANA upgrades.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-background/80 p-4 shadow-sm">
                    <Zap className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-xs font-bold text-foreground sm:text-sm">
                        Integration &amp; API Feasibility
                      </h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Architect direct REST/OData or SAP Integration Suite pipelines to CRMs,
                        e-commerce, banking, and custom web portals.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-background/80 p-4 shadow-sm">
                    <FileCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-xs font-bold text-foreground sm:text-sm">
                        Sprint Scope &amp; Fixed-Cost Blueprint
                      </h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Receive a milestone-driven implementation plan with transparent deliverables
                        and zero junior agency overhead.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> No Sales Pressure
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> 100% Confidential
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> Senior Architects
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive Assessment Requester */}
              <div className="lg:col-span-6 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
                <div className="border-b border-border/70 pb-4">
                  <h3 className="text-base font-bold text-foreground sm:text-lg">
                    Request Your Free Assessment Blueprint
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Fill in your details below or book a live architecture consultation.
                  </p>
                </div>

                <form onSubmit={handleAssessmentSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acme Manufacturing Ltd."
                      value={assessmentCompany}
                      onChange={(e) => setAssessmentCompany(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Current SAP System
                      </label>
                      <select
                        value={assessmentLandscape}
                        onChange={(e) => setAssessmentLandscape(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                      >
                        <option value="SAP S/4HANA (Private / On-Premise)">
                          SAP S/4HANA (Private / On-Prem)
                        </option>
                        <option value="SAP S/4HANA Cloud (Public Edition)">
                          SAP S/4HANA Cloud (Public)
                        </option>
                        <option value="SAP ECC 6.0">SAP ECC 6.0</option>
                        <option value="Evaluating SAP / Migration">
                          Evaluating SAP / Migration
                        </option>
                        <option value="Other ERP / Hybrid">Other ERP / Hybrid</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Area to Improve
                      </label>
                      <select
                        value={assessmentFocus}
                        onChange={(e) => setAssessmentFocus(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                      >
                        <option value="Procurement & P2P Automation">
                          Procurement &amp; P2P Automation
                        </option>
                        <option value="Finance, AP & AR Automation">
                          Finance, AP &amp; AR Automation
                        </option>
                        <option value="Sales & Order-to-Cash (O2C)">
                          Sales &amp; Order-to-Cash (O2C)
                        </option>
                        <option value="SAP BTP & API Integration">
                          SAP BTP &amp; API Integration
                        </option>
                        <option value="Vendor / Customer Portals">Vendor / Customer Portals</option>
                        <option value="S/4HANA Migration & Clean Core">
                          S/4HANA Migration &amp; Clean Core
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Key Bottlenecks or Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Need automated 3-way invoice matching; integrating S/4HANA with our custom vendor app and Salesforce..."
                      value={assessmentDetails}
                      onChange={(e) => setAssessmentDetails(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Business Email / Phone *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="name@company.com or +91 98765 43210"
                      value={assessmentContact}
                      onChange={(e) => setAssessmentContact(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm"
                    >
                      <Send className="h-4 w-4" /> Request SAP Consultation
                    </button>
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/80 px-5 py-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:text-sm"
                    >
                      <Calendar className="h-4 w-4 text-primary" />
                      Talk to SAP Team
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 11: Frequently Asked Questions ───────────────────────── */}
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Answers &amp; Guidance
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">{page.faqs.h2}</h2>
            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              Direct, factual answers to common commercial and technical queries.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
            {page.faqs.items.map((item, idx) => (
              <FAQAccordionItem key={idx} q={item.q} a={item.a} defaultOpen={idx === 0} />
            ))}
          </div>
        </section>

        {/* ── Section 12: Lead Magnet & Final CTA Banner ─────────────────────── */}
        <section className="border-t border-border/60 bg-gradient-to-b from-secondary/50 to-background py-14 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl bg-brand p-8 text-primary-foreground shadow-elevated sm:p-12 md:p-14">
              <div className="relative z-10 max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                  <Calendar className="h-3.5 w-3.5" /> SAP Initiative Planning
                </span>
                <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">
                  Planning an SAP initiative?
                </h2>
                <p className="text-xs leading-relaxed opacity-95 sm:text-base">
                  Share your current SAP environment, business goals and expected timeline. Yesp can
                  help evaluate the right approach for implementation, migration, integration or
                  ongoing SAP support.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <a
                    href="#assessment"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-7 py-3.5 text-xs font-extrabold text-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-sm"
                  >
                    Discuss Your SAP Requirement <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-white/20 sm:px-7 sm:py-4 sm:text-sm"
                  >
                    <Calendar className="h-4 w-4" />
                    Talk to SAP Team
                  </a>
                </div>

                <p className="pt-2 text-[11px] opacity-80">
                  Direct conversation with senior architects. No sales pressure. 100% confidential.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
