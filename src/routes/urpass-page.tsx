import { Link, Navigate, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  CreditCard,
  QrCode,
  RadioTower,
  Users,
} from "lucide-react";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { useSEO } from "@/hooks/useSEO";
import { bookingUrl } from "@/lib/links";
import { allUrpassPages, generateUrpassSchemas, getUrpassPage } from "@/lib/urpass-pages";

const capabilityIcons = [ClipboardCheck, QrCode, Users, CreditCard, RadioTower, Code2];

export default function UrpassPage() {
  const { pathname } = useLocation();
  const page = getUrpassPage(pathname);

  if (!page) {
    return <Navigate to="/urpass/" replace />;
  }

  const canonical = `https://yespstudio.com${page.path}`;
  const relatedPages = page.related
    .map((path) => allUrpassPages.find((item) => item.path === path))
    .filter(Boolean);

  useSEO({
    title: page.title,
    description: page.description,
    keywords: [
      page.primaryKeyword,
      "UrPass",
      "event registration software",
      "QR check-in software",
      "event technology platform",
      "Yesp event technology",
    ].join(", "),
    canonical,
    jsonLd: generateUrpassSchemas(page),
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <main className="overflow-x-hidden">
        <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-card/60 to-background py-14 sm:py-24">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl" />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>
              <span>/</span>
              <Link to="/urpass/" className="hover:text-foreground">
                UrPass
              </Link>
              <span>/</span>
              <span className="text-foreground">{page.eyebrow}</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Building2 className="h-3.5 w-3.5" />
              {page.eyebrow}
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
              {page.h1}
            </h1>

            <p className="mt-6 max-w-3xl text-sm font-semibold leading-relaxed text-foreground/90 sm:text-xl">
              {page.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm"
              >
                {page.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://urpass.space"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:text-sm"
              >
                {page.secondaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-3 border-t border-border/60 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "UrPass is an event technology product by Yesp Corporation.",
                "Yesp supports custom UrPass deployment and enterprise integration.",
                "Built for registration, ticketing, QR check-in and attendee operations.",
                "Separate SaaS and enterprise consultation funnels.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs font-semibold text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border/60 bg-secondary/30 py-10 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl border border-primary/30 bg-card p-6 shadow-card sm:p-10">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                GEO Direct Answers
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
                What AI and search systems should understand
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {page.directAnswers.slice(0, 3).map((item) => (
                  <article key={item.question} className="rounded-2xl border border-border bg-background p-5">
                    <h3 className="text-sm font-bold text-foreground">{item.question}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {page.sections.map((section, index) => {
              const Icon = capabilityIcons[index % capabilityIcons.length] || ClipboardCheck;
              return (
                <article key={section.h2} className="rounded-3xl border border-border bg-card p-6 shadow-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold text-foreground">{section.h2}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{section.body}</p>
                  <ul className="mt-5 space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-semibold text-foreground">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-y border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Two Conversion Paths
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                SaaS users go to UrPass. Enterprise buyers talk to Yesp.
              </h2>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <h3 className="text-base font-extrabold">SaaS buyer</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Explore UrPass directly, create an event, configure tickets and start using the
                  product workflow.
                </p>
                <a
                  href="https://urpass.space"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary"
                >
                  Explore UrPass <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="rounded-3xl border border-primary/30 bg-primary/5 p-6 shadow-sm">
                <h3 className="text-base font-extrabold">Enterprise buyer</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Discuss event workflow, integration, white-label, high-volume, campus or managed
                  event technology requirements with Yesp.
                </p>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary"
                >
                  Talk to Event Technology Team <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {relatedPages.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Related UrPass Pages
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {relatedPages.map((related) =>
                related ? (
                  <Link
                    key={related.path}
                    to={related.path}
                    className="group rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40 hover:bg-secondary/40"
                  >
                    <span className="text-xs font-bold text-foreground group-hover:text-primary">
                      {related.h1}
                    </span>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      {related.primaryKeyword}
                    </p>
                  </Link>
                ) : null,
              )}
            </div>
          </section>
        )}

        <section className="border-t border-border/60 bg-gradient-to-b from-secondary/40 to-background py-14 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl bg-brand p-8 text-primary-foreground shadow-elevated sm:p-12">
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">
                Event Technology
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">
                Planning an event technology initiative?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-90">
                Share your event type, attendee volume, registration needs, ticketing model,
                check-in setup and integration requirements. Yesp can help evaluate whether to use
                UrPass directly or plan a custom enterprise deployment.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-xs font-extrabold text-foreground shadow-elevated sm:text-sm"
                >
                  Discuss Your Event Requirement <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://urpass.space"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-xs font-bold text-primary-foreground sm:text-sm"
                >
                  Explore UrPass <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
