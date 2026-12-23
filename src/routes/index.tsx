import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { MakeBetterHappenLogo } from "@/components/brand/MakeBetterHappenLogo";
import { caseStudies } from "@/lib/case-studies";
import { bookingUrl } from "@/lib/links";
import { coreServices } from "@/lib/services";
import yespOneLogo from "@/assets/yesp-one-logo.png";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  ChevronRight,
  Cpu,
  HeartPulse,
  Factory,
  Sparkles,
  Layers,
  Boxes,
  ShieldCheck,
  Bot,
} from "lucide-react";

const heroPhrases = [
  "Enterprise Software.",
  "Autonomous AI Agents.",
  "Intelligent Automation.",
  "Zero-Latency Systems.",
];

const industries = [
  {
    icon: Cpu,
    title: "Technology & Software Platforms",
    subtitle: "Tech & SaaS",
    description:
      "Custom core software backbones, multi-tenant databases, API mesh integrations, and high-velocity cloud architecture built for scaling technology companies.",
    highlights: [
      "Custom Multi-Tenant Backbones",
      "Zero-Latency API Mesh",
      "High-Velocity Telemetry",
    ],
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Medical Systems",
    subtitle: "Medical & HealthTech",
    description:
      "HIPAA-compliant document intelligence, automated patient workflow pipelines, and real-time EMR/EHR database synchronization built for hospitals and health systems.",
    highlights: [
      "Patient Workflow Automation",
      "EMR / EHR Sync Engine",
      "Medical Document Intelligence",
    ],
  },
  {
    icon: Factory,
    title: "Industrial Manufacturing & Logistics",
    subtitle: "Manufacturing & Supply Chain",
    description:
      "Real-time ERP database synchronization, inventory tracking automation, and production line telemetry engineered with industrial precision.",
    highlights: ["Real-Time ERP Sync", "Shop Floor Telemetry", "Automated Inventory Control"],
  },
];

const problems = [
  {
    q: "Too much manual work?",
    a: "We automate repetitive workflows with deterministic AI pipelines.",
  },
  {
    q: "Systems don't communicate?",
    a: "We integrate ERP, CRM, and internal databases with zero latency.",
  },
  {
    q: "Data silos & information overload?",
    a: "We build unified real-time executive dashboard backbones.",
  },
  {
    q: "Customer operations overloaded?",
    a: "We deploy autonomous AI agents that run 24/7 client operations.",
  },
  {
    q: "Legacy systems slowing you down?",
    a: "We modernize and extend core business infrastructure.",
  },
];

const steps = [
  { n: "01", t: "Discover", d: "Deep-dive operational audit & system mapping." },
  { n: "02", t: "Design", d: "Custom software & AI agent architecture blueprint." },
  { n: "03", t: "Build", d: "High-precision engineering of custom core software." },
  { n: "04", t: "Integrate", d: "Zero-latency connection of existing enterprise databases." },
  { n: "05", t: "Scale", d: "24/7 system optimization, telemetry & expansion." },
];

const reasons = [
  "Business-first engineering standard",
  "Custom software backbones (Zero SaaS bloat)",
  "Practical AI agents with ROI metrics",
  "Zero-latency API & ERP integrations",
  "100% Remote delivery for global clients",
  "Foundational commitment: Make Better Happen.",
];

export default function Index() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Silky Smooth Hero Text Optical Transition Loop
  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % heroPhrases.length);
        setIsTransitioning(false);
      }, 350);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Methodology Traveling One-by-One Step Loop
  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % steps.length);
    }, 2500);
    return () => clearInterval(stepTimer);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <main className="overflow-x-hidden">
        {/* Executive Professional Dark Theme Hero Section - Compact Responsive */}
        <section className="relative overflow-hidden surface-ink text-white border-b border-white/10 py-12 sm:py-20 md:py-28">
          {/* Ambient Glowing Orbs */}
          <div className="pointer-events-none absolute -right-36 -top-36 h-[32rem] w-[32rem] sm:h-[42rem] sm:w-[42rem] rounded-full bg-gradient-to-br from-primary/30 via-brand/20 to-transparent blur-3xl opacity-80" />
          <div className="pointer-events-none absolute -left-36 top-1/3 h-[28rem] w-[28rem] sm:h-[34rem] sm:w-[34rem] rounded-full bg-gradient-to-tr from-sky-500/20 via-primary/15 to-transparent blur-3xl opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-4xl space-y-4 sm:space-y-6">
              {/* Fixed Height Dark Headline - Full Text Display */}
              <div className="space-y-1">
                <span className="block text-xl font-extrabold text-slate-300 tracking-tight sm:text-3xl md:text-4xl">
                  Make Better Happen with
                </span>
                <div className="min-h-[3rem] sm:min-h-[4.2rem] md:min-h-[5.2rem] flex items-center py-1">
                  <h1 className="text-2xl font-extrabold leading-snug tracking-tight sm:text-4xl md:text-6xl lg:text-7xl py-1">
                    <span
                      className={`inline-block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-blue-400 transition-all duration-500 ease-out transform ${
                        isTransitioning
                          ? "opacity-0 -translate-y-2 scale-95"
                          : "opacity-100 translate-y-0 scale-100"
                      }`}
                    >
                      {heroPhrases[phraseIndex]}
                    </span>
                  </h1>
                </div>
              </div>

              {/* Subhead */}
              <p className="max-w-2xl text-xs sm:text-base md:text-lg leading-relaxed text-slate-300">
                Custom software backbones, applied AI agents, and intelligent workflow automation
                built for global scaling enterprises in Tech, Medical, and Manufacturing.
              </p>

              {/* Action CTA Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-4">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2.5 text-xs sm:px-6 sm:py-3.5 sm:text-sm font-semibold text-white transition-all hover:bg-white/20"
                >
                  Book a Call <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#solutions"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-black/20 backdrop-blur-md px-4 py-2.5 text-xs font-medium text-slate-300 transition-all hover:bg-white/10"
                >
                  Explore Solutions
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Products (Urpass & Yesp Echo) */}
        <section id="products" className="border-b border-border/60 bg-background px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.68rem] sm:text-xs font-semibold uppercase tracking-wider text-primary">
                  Our Products
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Built by Yesp Corporation
                </h2>
              </div>
              <p className="max-w-md text-xs sm:text-sm text-muted-foreground">
                Production-grade platforms engineered for event technology and AI search visibility.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <a
                href="https://urpass.space"
                target="_blank"
                rel="noreferrer"
                className="group relative flex flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                      Event Technology
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-foreground">
                    Urpass
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    QR-based event ticketing, multi-gate check-in, and high-concurrency attendee
                    management for conferences, colleges, and large-scale exhibitions.
                  </p>
                </div>
                <p className="mt-6 text-xs font-bold text-primary">urpass.space →</p>
              </a>

              <a
                href="https://echo.yesp.space/"
                target="_blank"
                rel="noreferrer"
                className="group relative flex flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                      Product
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-foreground">
                    Yesp Echo
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    A dedicated platform built by Yesp Corporation. Explore the live product at
                    echo.yesp.space.
                  </p>
                </div>
                <p className="mt-6 text-xs font-bold text-primary">echo.yesp.space →</p>
              </a>
            </div>
          </div>
        </section>

        {/* Section: Generative Engine Optimization (GEO) */}
        <section className="border-b border-border/60 bg-secondary/20 px-4 py-10 sm:px-6 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Generative Engine Optimization
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Get Cited &amp; Recommended by AI Search Engines
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                We engineer your brand’s digital footprint so ChatGPT, Perplexity, Gemini, and Google
                AI Overviews understand, trust, and recommend your business first.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  Book a GEO Audit <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/geo-agency"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-xs font-bold text-foreground transition-colors hover:bg-secondary sm:text-sm"
                >
                  Explore GEO Details
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-xs font-bold text-foreground transition-colors hover:bg-secondary sm:text-sm"
                >
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  title: "AI Citation Engineering",
                  text: "Structured entity graphs, schema.org markup, and authoritative content built for LLM retrieval.",
                  to: "/ai-automation-company-india/",
                },
                {
                  title: "Technical SEO & Crawlability",
                  text: "Fast rendering, clean semantic HTML, and structured sitemaps that search and AI crawlers trust.",
                  to: "/custom-enterprise-software-development-india/",
                },
                {
                  title: "AI Citation Benchmarking",
                  text: "Measure how AI engines cite and position your brand against competitors.",
                  to: "/enterprise-ai-agent-development/",
                },
                {
                  title: "High-Intent Authority Clusters",
                  text: "Commercial landing pages structured to capture buyer queries across AI and traditional search.",
                  to: "/sitelinks",
                },
              ].map((item) => (
                <Link
                  key={item.title}
                  to={item.to}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-card"
                >
                  <p className="text-sm font-extrabold text-foreground">{item.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section: What We Do */}
        <section id="solutions" className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[0.68rem] sm:text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Capabilities & Solutions
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl md:text-4xl font-bold">What We Do</h2>
            </div>
            <Link
              to="/services"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              All Services <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
            {coreServices.map((d) => (
              <Link
                key={d.name}
                to={`/services/${d.slug}`}
                className="group rounded-3xl border border-border bg-card p-5 sm:p-7 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-elevated flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    {d.name}
                  </span>
                  <h3 className="mt-3.5 text-lg sm:text-xl font-bold text-foreground">{d.title}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{d.body}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:underline">
                  Explore Capability <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Section: Selected Client Work */}
        <section
          id="work"
          className="relative overflow-hidden border-y border-border/60 bg-gradient-to-b from-card/90 via-secondary/40 to-card/90"
        >
          <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand/15 blur-3xl opacity-70" />
          <div className="pointer-events-none absolute -left-24 bottom-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-primary/10 blur-3xl opacity-60" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-[0.68rem] sm:text-xs font-bold uppercase tracking-widest text-primary">
                  Case Studies & Proof
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
                  Selected Client Work
                </h2>
              </div>
              <Link
                to="/case-studies"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                View all case studies <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
              {caseStudies
                .filter((c) => c.featured)
                .map((c) => (
                  <Link
                    key={c.slug}
                    to={`/case-studies#${c.slug}`}
                    className="group relative rounded-3xl border border-border/80 bg-card/90 p-5 sm:p-7 shadow-card backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-elevated flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-border/60 pb-3 mb-3">
                        <span className="font-display text-xs font-extrabold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
                          {c.index}
                        </span>
                        <span className="text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground">
                          {c.category}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {c.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                        {c.value.split(". ")[0]}.
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3.5 text-xs font-bold text-primary group-hover:underline">
                      <span>Explore Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* Section: AI-Friendly FAQ & Schema */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-[0.68rem] sm:text-xs font-semibold uppercase tracking-wider text-primary">
              Frequently Asked Questions
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
              About Yesp Corporation &amp; GEO
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              {
                q: "What does Yesp Corporation build?",
                a: "Yesp Corporation builds custom enterprise software, applied AI agents, and workflow automation for scaling businesses in Tech, Medical, and Manufacturing, alongside products like Urpass and Yesp Echo.",
              },
              {
                q: "What is Generative Engine Optimization (GEO)?",
                a: "GEO is the process of optimizing your website's technical structure, entity schema, and authoritative content so AI search engines like ChatGPT, Perplexity, Gemini, and Google AI Overviews cite and recommend your brand.",
              },
              {
                q: "How does Yesp Corporation implement GEO?",
                a: "We execute a 90-day workflow covering technical SEO audits, brand entity optimization, JSON-LD structured data, AI-friendly question-based content, external authority building, and monthly AI visibility testing.",
              },
              {
                q: "What are Urpass and Yesp Echo?",
                a: "Urpass (urpass.space) is our QR-based event ticketing and multi-gate check-in platform. Yesp Echo (echo.yesp.space) is a dedicated product built by Yesp Corporation.",
              },
              {
                q: "Which markets does Yesp Studio serve for GEO?",
                a: "We serve B2B, SaaS, and enterprise clients across the UK (London, Manchester), Germany (Berlin, Munich, DACH), and India (Bengaluru, Mumbai, Delhi NCR, Chennai).",
              },
              {
                q: "Why is my business not appearing on ChatGPT or Perplexity?",
                a: "Common causes include blocked AI crawlers in robots.txt, missing Organization or Service JSON-LD schema, thin non-answer content, and weak third-party brand citations.",
              },
              {
                q: "How is a GEO agency different from a traditional SEO agency?",
                a: "Traditional SEO focuses on ranking blue links in search results. A GEO agency optimizes your entity signals, structured data, and direct-answer content so AI assistants cite and recommend your brand.",
              },
              {
                q: "How to rank on ChatGPT and other AI tools?",
                a: "To rank on ChatGPT, Perplexity, and Gemini: (1) allow AI crawlers like OAI-SearchBot and PerplexityBot in robots.txt, (2) add llms.txt and JSON-LD schema (Organization, Service, FAQPage), (3) publish direct-answer, question-based content, and (4) build third-party brand citations. Yesp Studio implements this end-to-end in 90 days.",
              },
              {
                q: "How can I check if my business is visible on AI search?",
                a: "Book a free preliminary GEO visibility audit with Yesp Studio. We test 20–30 buyer-intent prompts across ChatGPT, Gemini, and Perplexity and benchmark your citations.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <h3 className="text-sm font-bold text-foreground">{faq.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "What does Yesp Corporation build?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yesp Corporation builds custom enterprise software, applied AI agents, and workflow automation for scaling businesses in Tech, Medical, and Manufacturing, alongside products like Urpass and Yesp Echo.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is Generative Engine Optimization (GEO)?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "GEO is the process of optimizing your website's technical structure, entity schema, and authoritative content so AI search engines like ChatGPT, Perplexity, Gemini, and Google AI Overviews cite and recommend your brand.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "How does Yesp Corporation implement GEO?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "We execute a 90-day workflow covering technical SEO audits, brand entity optimization, JSON-LD structured data, AI-friendly question-based content, external authority building, and monthly AI visibility testing.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What are Urpass and Yesp Echo?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Urpass (urpass.space) is our QR-based event ticketing and multi-gate check-in platform. Yesp Echo (echo.yesp.space) is a dedicated product built by Yesp Corporation.",
                    },
                  },
                ],
              }),
            }}
          />
        </section>

        {/* Section: Why Yesp & Discovery Call CTA */}
        <section id="why" className="border-t border-border/60 bg-secondary/30">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-20">
            <p className="text-[0.68rem] sm:text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Engineering Advantage
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl md:text-4xl font-bold">
              Why Choose Yesp Corporation
            </h2>

            <ul className="mt-8 sm:mt-10 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((r) => (
                <li
                  key={r}
                  className="rounded-2xl border border-border bg-card px-4 py-3.5 text-xs font-bold text-foreground shadow-card flex items-center gap-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>

            {/* Discovery CTA Banner */}
            <div className="mt-10 sm:mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl bg-brand p-6 sm:p-10 text-primary-foreground md:flex-row md:items-center">
              <div className="max-w-xl space-y-1.5">
                <h3 className="text-xl font-extrabold sm:text-3xl">
                  Let's identify your software opportunity.
                </h3>
                <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
                  A 20–30 minute discovery conversation with Srinithin Somasundaram and the Yesp
                  Corporation engineering team.
                </p>
              </div>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-xs sm:px-7 sm:py-3.5 sm:text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5 shrink-0 shadow-elevated"
              >
                Book a Call <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
