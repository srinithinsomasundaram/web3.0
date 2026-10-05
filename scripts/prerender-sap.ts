import fs from "node:fs";
import path from "node:path";
import { allSapPages, generateSapSchemas } from "../src/lib/sap-pages";
import { allUrpassPages } from "../src/lib/urpass-pages";
import { allCommercialPages, generateCommercialSchemas } from "../src/lib/commercial-seo-pages";
import { bookingUrl } from "../src/lib/links";

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, "dist");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderPageHtml(page: (typeof allSapPages)[0]): string {
  const isPillar = page.path === "/sap-consulting-india/";
  const formattedToday = new Date().toISOString().split("T")[0];

  return `
    <div class="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <!-- SiteHeader -->
      <header class="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div class="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="/" class="flex min-w-0 items-center gap-3">
            <span class="flex min-w-0 flex-col leading-none">
              <span class="font-display text-lg font-extrabold tracking-normal text-foreground sm:text-xl">
                Yesp
              </span>
              <span class="hidden text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground min-[380px]:block">
                Corporation
              </span>
            </span>
          </a>
          <nav class="hidden items-center gap-6 text-xs font-semibold text-muted-foreground lg:flex">
            <a href="https://one.yespstudio.com/" target="_blank" rel="noreferrer" class="transition-colors hover:text-foreground">Yesp One</a>
            <a href="/#solutions" class="transition-colors hover:text-foreground">Solutions</a>
            <a href="/sap-consulting-india/" class="transition-colors text-foreground font-bold">SAP Consulting</a>
            <a href="/tech-expertise" class="transition-colors hover:text-foreground">Tech Expertise</a>
            <a href="/case-studies" class="transition-colors hover:text-foreground">Case Studies</a>
            <a href="/about" class="transition-colors hover:text-foreground">About</a>
            <a href="/contact" class="transition-colors hover:text-foreground">Contact</a>
          </nav>
          <div class="flex items-center gap-3">
            <a href="${bookingUrl}" target="_blank" rel="noreferrer" class="hidden sm:inline-flex items-center justify-center rounded-full bg-brand px-4 py-2 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-95 transition-opacity">
              Talk to SAP Team
            </a>
          </div>
        </div>
      </header>

      <main class="overflow-x-hidden">
        <!-- Breadcrumb & Status Bar -->
        <div class="border-b border-border/50 bg-secondary/30">
          <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs text-muted-foreground sm:px-6">
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-medium">
              <a href="/" class="transition-colors hover:text-foreground">Home</a>
              <span>/</span>
              <a href="/sap-consulting-india/" class="transition-colors hover:text-foreground">SAP Consulting</a>
              <span>/</span>
              <span class="font-semibold text-foreground truncate max-w-[200px] sm:max-w-none">${escapeHtml(page.eyebrow)}</span>
            </nav>
            <div class="flex items-center gap-2">
              ${
                page.isPriorityPillar
                  ? `<span class="inline-flex items-center gap-1 rounded-full bg-accent/80 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                      Priority Pillar #${page.priorityRank}
                    </span>`
                  : ""
              }
              <span class="hidden items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground sm:inline-flex">
                ${escapeHtml(page.geoContext)}
              </span>
            </div>
          </div>
        </div>

        <!-- Hero Section -->
        <section class="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-card/50 to-background py-14 sm:py-24">
          <div class="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div class="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              ${escapeHtml(page.eyebrow)}
            </div>

            <h1 class="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              ${escapeHtml(page.h1Title)}
            </h1>

            <p class="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-foreground/90 sm:text-xl">
              ${escapeHtml(page.openingHook)}
            </p>

            <p class="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-base">
              ${escapeHtml(page.quickSummary)}
            </p>

            <!-- CTAs -->
            <div class="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
              <a
                href="${bookingUrl}"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-sm"
              >
                ${escapeHtml(page.cta.primaryCtaText || "Discuss Your SAP Requirement")}
              </a>
              <a
                href="#assessment"
                class="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:px-7 sm:py-4 sm:text-sm shadow-sm"
              >
                ${escapeHtml(page.cta.secondaryCtaText || "Request an SAP Assessment")}
              </a>
            </div>

            <!-- Trust Points -->
            <div class="mt-10 grid grid-cols-2 gap-3 border-t border-border/50 pt-8 sm:grid-cols-4 sm:gap-6">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-muted-foreground">Direct Senior Architects</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-muted-foreground">Clean Core &amp; BTP First</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-muted-foreground">6–12 Week Sprints</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-muted-foreground">Zero Vendor Lock-In</span>
              </div>
            </div>
          </div>
        </section>

        <!-- GEO Direct Answers Block -->
        <section class="border-b border-border/60 bg-secondary/30 py-10 sm:py-16">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="rounded-3xl border border-primary/30 bg-card p-6 shadow-card sm:p-10">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-5">
                <div>
                  <span class="text-xs font-bold uppercase tracking-widest text-primary">
                    GEO Direct Answers
                  </span>
                  <h2 class="text-lg font-extrabold sm:text-xl">${escapeHtml(page.geoAnswerBlock.heading)}</h2>
                </div>
                <span class="rounded-full border border-border bg-secondary/80 px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                  Optimized for AI Search &amp; Verified Citations
                </span>
              </div>

              <div class="mt-6 space-y-6">
                ${page.geoAnswerBlock.items
                  .map(
                    (item) => `
                  <div class="rounded-2xl border border-border/80 bg-background/70 p-5 sm:p-6">
                    <h3 class="text-sm font-bold text-foreground sm:text-base">
                      ${escapeHtml(item.question)}
                    </h3>
                    <blockquote class="mt-2.5 border-l-2 border-primary pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      <p>${escapeHtml(item.directAnswer)}</p>
                    </blockquote>
                    ${
                      item.technicalDetails
                        ? `<p class="mt-3 text-[11px] font-medium text-muted-foreground/80 sm:text-xs">
                            <strong class="text-foreground">Technical Architecture:</strong> ${escapeHtml(item.technicalDetails)}
                          </p>`
                        : ""
                    }
                  </div>
                `,
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Section 1: Detailed Overview -->
        <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p class="text-xs font-bold uppercase tracking-widest text-primary">Service Overview</p>
              <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                ${escapeHtml(page.overview.h2)}
              </h2>

              <div class="mt-6 space-y-4 text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-loose">
                ${page.overview.content.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              </div>
            </div>

            ${
              page.overview.highlightQuote
                ? `
              <div class="rounded-3xl border border-border bg-gradient-to-br from-card via-secondary/20 to-card p-6 shadow-card sm:p-8">
                <p class="font-display text-sm font-bold leading-relaxed text-foreground sm:text-base">
                  &ldquo;${escapeHtml(page.overview.highlightQuote)}&rdquo;
                </p>
                <div class="mt-6 flex items-center gap-3 border-t border-border/60 pt-4">
                  <div class="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-xs font-bold text-primary-foreground">
                    Yesp
                  </div>
                  <div>
                    <p class="text-xs font-bold text-foreground">Srinithin Somasundaram</p>
                    <p class="text-[11px] text-muted-foreground">Founder &amp; Chief Architect, Yesp Corporation</p>
                  </div>
                </div>
              </div>
            `
                : ""
            }
          </div>
        </section>

        <!-- Section 2: Challenges We Solve -->
        <section class="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="max-w-2xl">
              <p class="text-xs font-bold uppercase tracking-widest text-primary">Operational Problems</p>
              <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                ${escapeHtml(page.challenges.h2)}
              </h2>
              <p class="mt-2 text-xs text-muted-foreground sm:text-sm">
                ${escapeHtml(page.challenges.subtitle)}
              </p>
            </div>

            <div class="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2">
              ${page.challenges.items
                .map(
                  (challenge) => `
                <div class="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-7">
                  <h3 class="text-sm font-extrabold text-foreground sm:text-base">
                    ${escapeHtml(challenge.title)}
                  </h3>
                  <div class="mt-4 space-y-2.5 text-xs sm:text-sm">
                    <div>
                      <span class="font-semibold text-destructive/90">Symptom: </span>
                      <span class="text-muted-foreground">${escapeHtml(challenge.symptom)}</span>
                    </div>
                    <div>
                      <span class="font-semibold text-foreground/80">Business Drag: </span>
                      <span class="text-muted-foreground">${escapeHtml(challenge.businessImpact)}</span>
                    </div>
                    <div class="rounded-xl border border-primary/20 bg-primary/5 p-3 text-foreground">
                      <span class="font-bold text-primary">Yesp Engineering Fix: </span>
                      <span class="text-muted-foreground">${escapeHtml(challenge.yespSolution)}</span>
                    </div>
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Section 3: Technical Capabilities -->
        <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div class="max-w-2xl">
            <p class="text-xs font-bold uppercase tracking-widest text-primary">Capabilities &amp; Architecture</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              ${escapeHtml(page.capabilities.h2)}
            </h2>
            <p class="mt-2 text-xs text-muted-foreground sm:text-sm">
              ${escapeHtml(page.capabilities.subtitle)}
            </p>
          </div>

          <div class="mt-6 rounded-2xl border border-border bg-secondary/40 p-4 sm:p-5">
            <p class="text-xs font-bold uppercase tracking-wider text-foreground">Architectural Guardrails:</p>
            <ul class="mt-2.5 grid gap-2 sm:grid-cols-2 text-xs text-muted-foreground">
              ${page.capabilities.architectureNotes.map((note) => `<li>• ${escapeHtml(note)}</li>`).join("")}
            </ul>
          </div>

          <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            ${page.capabilities.modules
              .map(
                (mod) => `
              <div class="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div>
                  <span class="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold text-primary">
                    ${escapeHtml(mod.sapModule)}
                  </span>
                  <h3 class="mt-3 text-sm font-bold text-foreground sm:text-base">
                    ${escapeHtml(mod.name)}
                  </h3>
                  <p class="mt-2 text-xs leading-relaxed text-muted-foreground">
                    ${escapeHtml(mod.description)}
                  </p>
                </div>
                <div class="mt-5 border-t border-border/50 pt-3">
                  <p class="text-[11px] font-bold text-foreground">Key Capabilities:</p>
                  <ul class="mt-1.5 space-y-1 text-[11px] text-muted-foreground">
                    ${mod.keyFeatures.map((f) => `<li>• ${escapeHtml(f)}</li>`).join("")}
                  </ul>
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        </section>

        <!-- Section 4: Implementation Deliverables -->
        <section class="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="max-w-2xl">
              <p class="text-xs font-bold uppercase tracking-widest text-primary">Project Roadmap</p>
              <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                ${escapeHtml(page.deliverables.h2)}
              </h2>
              <p class="mt-2 text-xs text-muted-foreground sm:text-sm">
                ${escapeHtml(page.deliverables.subtitle)}
              </p>
            </div>

            <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              ${page.deliverables.items
                .map(
                  (deliv, idx) => `
                <div class="rounded-3xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <div class="flex items-center justify-between gap-2">
                      <span class="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-extrabold text-primary">
                        ${String(idx + 1).padStart(2, "0")}
                      </span>
                      <span class="text-[11px] font-semibold text-muted-foreground">
                        ${escapeHtml(deliv.timeline)}
                      </span>
                    </div>
                    <p class="mt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">${escapeHtml(deliv.phase)}</p>
                    <h3 class="mt-1 text-sm font-extrabold text-foreground sm:text-base">${escapeHtml(deliv.title)}</h3>
                    <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(deliv.deliverable)}</p>
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Section 5: Workflow Optimization -->
        <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div class="max-w-3xl">
            <p class="text-xs font-bold uppercase tracking-widest text-primary">Workflow Transformation</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              ${escapeHtml(page.workflowOptimization.h2)}
            </h2>
            <p class="mt-2 text-xs text-muted-foreground sm:text-sm">
              ${escapeHtml(page.workflowOptimization.description)}
            </p>
          </div>

          <div class="mt-8 space-y-4 sm:mt-12">
            ${page.workflowOptimization.steps
              .map(
                (step) => `
              <div class="grid gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm md:grid-cols-[80px_1fr_1.2fr] md:items-center sm:p-6">
                <div class="flex items-center gap-2 md:flex-col md:items-start">
                  <span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand font-display text-sm font-extrabold text-primary-foreground">
                    ${escapeHtml(step.stepNumber)}
                  </span>
                  <span class="text-xs font-bold text-muted-foreground md:mt-1">${escapeHtml(step.stage)}</span>
                </div>
                <div class="rounded-2xl border border-border bg-background p-4 text-xs">
                  <p class="font-bold text-destructive">Legacy Bottleneck:</p>
                  <p class="mt-1 text-muted-foreground">${escapeHtml(step.currentBottleneck)}</p>
                </div>
                <div class="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-xs">
                  <p class="font-bold text-primary">Yesp Optimized Flow:</p>
                  <p class="mt-1 text-foreground">${escapeHtml(step.optimizedWorkflow)}</p>
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        </section>

        <!-- Section 6: Integrations -->
        <section class="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="max-w-2xl">
              <p class="text-xs font-bold uppercase tracking-widest text-primary">Ecosystem Connectivity</p>
              <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                ${escapeHtml(page.integrations.h2)}
              </h2>
              <p class="mt-2 text-xs text-muted-foreground sm:text-sm">
                ${escapeHtml(page.integrations.subtitle)}
              </p>
            </div>

            <div class="mt-8 grid gap-5 sm:grid-cols-2">
              ${page.integrations.connections
                .map(
                  (conn) => `
                <div class="rounded-3xl border border-border bg-card p-6 shadow-sm">
                  <div class="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                    <h3 class="text-sm font-bold text-foreground">${escapeHtml(conn.category)}</h3>
                    <span class="text-[11px] font-semibold text-primary">${escapeHtml(conn.protocol)}</span>
                  </div>
                  <div class="mt-3 flex flex-wrap gap-1.5">
                    ${conn.systems.map((sys) => `<span class="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-foreground">${escapeHtml(sys)}</span>`).join("")}
                  </div>
                  <p class="mt-3 text-xs leading-relaxed text-muted-foreground">
                    ${escapeHtml(conn.useCase)}
                  </p>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Section 7: Audience & Outcomes -->
        <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div class="rounded-3xl border border-border bg-gradient-to-br from-card via-secondary/20 to-card p-6 shadow-card sm:p-10">
            <p class="text-xs font-bold uppercase tracking-widest text-primary">Strategic Alignment</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              ${escapeHtml(page.audience.h2)}
            </h2>

            <div class="mt-8 grid gap-6 md:grid-cols-3">
              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-foreground">Target Decision Makers</h3>
                <ul class="mt-3 space-y-2 text-xs text-muted-foreground">
                  ${page.audience.targetRoles.map((role) => `<li>• ${escapeHtml(role)}</li>`).join("")}
                </ul>
              </div>

              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-foreground">Company Profiles</h3>
                <ul class="mt-3 space-y-2 text-xs text-muted-foreground">
                  ${page.audience.companyProfiles.map((comp) => `<li>• ${escapeHtml(comp)}</li>`).join("")}
                </ul>
              </div>

              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-foreground">Expected Business Outcomes</h3>
                <ul class="mt-3 space-y-2 text-xs text-muted-foreground">
                  ${page.audience.keyOutcomes.map((outcome) => `<li>• <strong class="text-foreground">${escapeHtml(outcome)}</strong></li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 8: Implementation Approach -->
        <section class="border-t border-border/60 bg-secondary/20 py-12 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="max-w-2xl">
              <p class="text-xs font-bold uppercase tracking-widest text-primary">Execution Model</p>
              <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                ${escapeHtml(page.implementationApproach.h2)}
              </h2>
            </div>

            <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              ${page.implementationApproach.steps
                .map(
                  (st) => `
                <div class="rounded-3xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <span class="rounded-full bg-accent px-2.5 py-0.5 text-xs font-extrabold text-primary">
                      Step ${escapeHtml(st.number)}
                    </span>
                    <h3 class="mt-3 text-sm font-bold text-foreground">${escapeHtml(st.title)}</h3>
                    <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(st.description)}</p>
                  </div>
                  <div class="mt-4 border-t border-border/60 pt-3">
                    <p class="text-[11px] font-bold text-primary">Deliverable:</p>
                    <p class="mt-0.5 text-[11px] text-muted-foreground">${escapeHtml(st.output)}</p>
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Section 9: Why Yesp vs Legacy Consultancies -->
        <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div class="max-w-2xl">
            <p class="text-xs font-bold uppercase tracking-widest text-primary">The Yesp Difference</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              ${escapeHtml(page.whyYesp.h2)}
            </h2>
          </div>

          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            ${page.whyYesp.differentiators
              .map(
                (diff) => `
              <div class="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <h3 class="text-sm font-extrabold text-foreground sm:text-base">${escapeHtml(diff.title)}</h3>
                <div class="mt-4 space-y-3 text-xs sm:text-sm">
                  <div class="rounded-xl border border-primary/20 bg-primary/5 p-3">
                    <span class="font-bold text-primary">Yesp Delivery: </span>
                    <span class="text-foreground">${escapeHtml(diff.yespWay)}</span>
                  </div>
                  <div class="rounded-xl border border-border bg-background p-3">
                    <span class="font-bold text-muted-foreground">Legacy Consulting: </span>
                    <span class="text-muted-foreground">${escapeHtml(diff.traditionalWay)}</span>
                  </div>
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        </section>

        <!-- Section 10: Topic Authority & Silo Links -->
        <section class="border-t border-border/60 bg-secondary/30 py-12 sm:py-16">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
              <div>
                <p class="text-xs font-bold uppercase tracking-widest text-primary">
                  Topic Authority &amp; Related Silo
                </p>
                <h2 class="text-xl font-extrabold sm:text-2xl">${escapeHtml(page.siloLinks.h2)}</h2>
              </div>
              <span class="rounded-full bg-card px-3 py-1 text-xs font-semibold text-muted-foreground border border-border">
                ${escapeHtml(page.siloLinks.siloName)}
              </span>
            </div>

            <div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              ${page.siloLinks.links
                .map(
                  (link) => `
                <a
                  href="${link.path}"
                  class="group rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:bg-secondary/40 shadow-sm block"
                >
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      ${escapeHtml(link.title)}
                    </span>
                    <span class="text-xs text-muted-foreground">↗</span>
                  </div>
                  <p class="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    ${escapeHtml(link.description)}
                  </p>
                </a>
              `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Section 11: Free Assessment Form -->
        <section id="assessment" class="scroll-mt-20 border-t border-border/70 bg-gradient-to-b from-secondary/40 via-card to-secondary/30 py-16 sm:py-24">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
              <div class="lg:col-span-6 space-y-5">
                <div class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
                  Already Using SAP?
                </div>
                <h2 class="text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
                  Get a Free SAP Process &amp; Integration Assessment
                </h2>
                <p class="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Tell us about your SAP landscape, transformation goals, integration needs, or support requirements. Our team will review your requirement and recommend the right engagement approach.
                </p>
                <div class="space-y-3.5 pt-2 text-xs text-muted-foreground">
                  <div>• <strong>Clean Core &amp; Custom Code Audit:</strong> Identify obsolete Z-code and user exits.</div>
                  <div>• <strong>Integration &amp; API Feasibility:</strong> Architect direct REST/OData pipelines.</div>
                  <div>• <strong>Sprint Scope &amp; Fixed-Cost Blueprint:</strong> Receive milestone-driven deliverables with zero junior overhead.</div>
                </div>
              </div>

              <div class="lg:col-span-6 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
                <h3 class="text-base font-bold text-foreground sm:text-lg">
                  Request Your Free Assessment Blueprint
                </h3>
                <p class="mt-1 text-xs text-muted-foreground">
                  Fill in your details below or book a live architecture consultation.
                </p>
                <div class="mt-5 space-y-4 text-xs">
                  <div>
                    <label class="block font-bold uppercase tracking-wider text-muted-foreground">Company Name *</label>
                    <input type="text" placeholder="e.g. Acme Manufacturing Ltd." class="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground" />
                  </div>
                  <div>
                    <label class="block font-bold uppercase tracking-wider text-muted-foreground">Business Email / Phone *</label>
                    <input type="text" placeholder="name@company.com or +91 98765 43210" class="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground" />
                  </div>
                  <div class="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <a href="${bookingUrl}" target="_blank" rel="noreferrer" class="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-xs font-bold text-primary-foreground shadow-elevated">
                      Request SAP Consultation
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 12: Frequently Asked Questions -->
        <section class="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
          <div class="text-center">
            <p class="text-xs font-bold uppercase tracking-widest text-primary">Answers &amp; Guidance</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">${escapeHtml(page.faqs.h2)}</h2>
            <p class="mt-2 text-xs text-muted-foreground sm:text-sm">
              Direct, factual answers to common commercial and technical queries.
            </p>
          </div>

          <div class="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8 space-y-4">
            ${page.faqs.items
              .map(
                (faq) => `
              <details open class="border-b border-border/70 pb-4 last:border-0">
                <summary class="cursor-pointer text-sm font-bold text-foreground py-2 hover:text-primary">
                  ${escapeHtml(faq.q)}
                </summary>
                <div class="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  ${escapeHtml(faq.a)}
                </div>
              </details>
            `,
              )
              .join("")}
          </div>
        </section>

        <!-- Section 13: Final CTA Banner -->
        <section class="border-t border-border/60 bg-gradient-to-b from-secondary/50 to-background py-14 sm:py-24">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="relative overflow-hidden rounded-3xl bg-brand p-8 text-primary-foreground shadow-elevated sm:p-12 md:p-14">
              <div class="relative z-10 max-w-2xl space-y-3">
                <span class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                  SAP Initiative Planning
                </span>
                <h2 class="text-2xl font-extrabold leading-tight sm:text-4xl">
                  Planning an SAP initiative?
                </h2>
                <p class="text-xs leading-relaxed opacity-95 sm:text-base">
                  Share your current SAP environment, business goals and expected timeline. Yesp can help evaluate the right approach for implementation, migration, integration or ongoing SAP support.
                </p>

                <div class="flex flex-wrap items-center gap-3 pt-4">
                  <a
                    href="${bookingUrl}"
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex items-center justify-center gap-2 rounded-full bg-background px-7 py-3.5 text-xs font-extrabold text-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-sm"
                  >
                    Discuss Your SAP Requirement →
                  </a>
                  <a
                    href="#assessment"
                    class="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-white/20 sm:px-7 sm:py-4 sm:text-sm"
                  >
                    Talk to SAP Team
                  </a>
                </div>

                <p class="pt-2 text-[11px] opacity-80">
                  Direct conversation with senior architects. No sales pressure. 100% confidential.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- SiteFooter -->
      <footer class="surface-ink border-t border-white/10 text-white">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
          <div class="grid gap-10 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
            <div class="md:col-span-3 space-y-4">
              <span class="font-display text-xl font-extrabold tracking-tight">Yesp Corporation</span>
              <p class="text-sm opacity-75 max-w-sm leading-relaxed">
                Make Better Happen. Enterprise Software, AI &amp; Automation for global businesses.
              </p>
              <div class="space-y-2 pt-1 text-xs opacity-70 font-medium">
                <p>Erode · Coimbatore · Bengaluru</p>
                <a href="mailto:hello@yespstudio.com" class="hover:text-white transition-colors">hello@yespstudio.com</a>
              </div>
            </div>
            <div class="md:col-span-2 space-y-3">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Company</p>
              <ul class="space-y-2.5 text-sm opacity-80 font-medium">
                <li><a href="/about" class="hover:opacity-100 transition-opacity">About Yesp</a></li>
                <li><a href="/vision" class="hover:opacity-100 transition-opacity">Vision &amp; Mission</a></li>
                <li><a href="/founder" class="hover:opacity-100 transition-opacity">Founder Profile</a></li>
                <li><a href="/press" class="hover:opacity-100 transition-opacity">Press Center</a></li>
                <li><a href="/careers" class="hover:opacity-100 transition-opacity">Remote Careers</a></li>
              </ul>
            </div>
            <div class="md:col-span-2 space-y-3">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Services</p>
              <ul class="space-y-2.5 text-sm opacity-80 font-medium">
                <li><a href="/services/digital" class="hover:opacity-100 transition-opacity">Yesp Digital</a></li>
                <li><a href="/services/ai-labs" class="hover:opacity-100 transition-opacity">Yesp AI Labs</a></li>
                <li><a href="/services/growth" class="hover:opacity-100 transition-opacity">Yesp Growth</a></li>
                <li><a href="/sap-consulting-india/" class="hover:opacity-100 transition-opacity text-primary font-semibold">SAP Practice</a></li>
              </ul>
            </div>
            <div class="md:col-span-5 space-y-3">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Executive Articles</p>
              <ul class="space-y-2.5 text-sm opacity-80 font-medium">
                <li><a href="/articles/eliminating-data-silos-with-zero-latency-integrations" class="hover:opacity-100 transition-opacity">Eliminating Data Silos with Zero-Latency ERP</a></li>
                <li><a href="/articles/building-custom-enterprise-software-vs-saas" class="hover:opacity-100 transition-opacity">Custom Software vs SaaS Bloat</a></li>
                <li><a href="/articles/practical-ai-agents-in-enterprise-workflows" class="hover:opacity-100 transition-opacity">Practical AI Agents in Enterprise Workflows</a></li>
              </ul>
            </div>
          </div>

          <div class="mt-12 border-t border-white/10 pt-8">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4">
              <div>
                <p class="text-xs font-bold uppercase tracking-widest text-primary">SAP Practice &amp; Solutions</p>
                <p class="text-xs text-white/70 mt-0.5">Enterprise SAP consulting across S/4HANA, BTP, integration, AMS and industry transformation.</p>
              </div>
              <a href="/sap-consulting-india/" class="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-white transition-colors">
                <span>Explore 25 Enterprise SAP Pages ↗</span>
              </a>
            </div>
            <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-xs text-white/70 pt-2">
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">S/4HANA</p>
                <ul class="space-y-1">
                  <li><a href="/sap-s4hana-consulting-india/" class="hover:text-white">S/4HANA Consulting</a></li>
                  <li><a href="/sap-s4hana-implementation-india/" class="hover:text-white">S/4HANA Implementation</a></li>
                  <li><a href="/ecc-to-s4hana-migration-india/" class="hover:text-white">ECC to S/4HANA Migration</a></li>
                  <li><a href="/sap-s4hana-readiness-assessment/" class="hover:text-white">Readiness Assessment</a></li>
                  <li><a href="/sap-implementation-services-india/" class="hover:text-white">SAP Implementation</a></li>
                  <li><a href="/sap-cloud-erp-consulting/" class="hover:text-white">Cloud ERP Consulting</a></li>
                </ul>
              </div>
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">BTP &amp; Integration</p>
                <ul class="space-y-1">
                  <li><a href="/sap-btp-consulting-india/" class="hover:text-white">SAP BTP Consulting</a></li>
                  <li><a href="/sap-integration-suite-consulting/" class="hover:text-white">Integration Suite</a></li>
                  <li><a href="/sap-clean-core-consulting/" class="hover:text-white">Clean Core</a></li>
                  <li><a href="/sap-api-integration-services/" class="hover:text-white">API Integration</a></li>
                  <li><a href="/sap-fiori-development-services/" class="hover:text-white">Fiori Development</a></li>
                  <li><a href="/sap-abap-cloud-development/" class="hover:text-white">ABAP Cloud</a></li>
                </ul>
              </div>
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">AMS &amp; Cloud</p>
                <ul class="space-y-1">
                  <li><a href="/sap-ams-support-india/" class="hover:text-white">SAP AMS Support</a></li>
                  <li><a href="/sap-managed-services-india/" class="hover:text-white">Managed Services</a></li>
                  <li><a href="/sap-l1-l2-l3-support/" class="hover:text-white">L1/L2/L3 Support</a></li>
                  <li><a href="/sap-basis-support-services/" class="hover:text-white">Basis Support</a></li>
                  <li><a href="/rise-with-sap-consulting-india/" class="hover:text-white">RISE with SAP</a></li>
                  <li><a href="/grow-with-sap-consulting-india/" class="hover:text-white">GROW with SAP</a></li>
                </ul>
              </div>
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">Industries</p>
                <ul class="space-y-1">
                  <li><a href="/sap-manufacturing-consulting-india/" class="hover:text-white">Manufacturing</a></li>
                  <li><a href="/sap-supply-chain-consulting-india/" class="hover:text-white">Supply Chain</a></li>
                  <li><a href="/sap-integration-consulting-india/" class="hover:text-white">Third-Party Integration</a></li>
                  <li><a href="/sap-cpi-consulting-india/" class="hover:text-white">SAP CPI</a></li>
                  <li><a href="/sap-btp-implementation-services/" class="hover:text-white">BTP Implementation</a></li>
                  <li class="pt-1 text-[11px] text-white/90">
                    <a href="/sitelinks" class="hover:text-white">View full SAP page directory</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs opacity-60">
            <p>© ${new Date().getFullYear()} Yesp Corporation. All rights reserved.</p>
            <div class="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
              <a href="/sitelinks" class="hover:opacity-100 transition-opacity">Sitelinks Directory</a>
              <span>·</span>
              <a href="/cookies" class="hover:opacity-100 transition-opacity">Cookie Policy</a>
              <span>·</span>
              <a href="/sitemap.xml" class="hover:opacity-100 transition-opacity">sitemap.xml</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `;
}

function renderCommercialPageHtml(page: (typeof allCommercialPages)[0]): string {
  const isAi = page.cluster === "ai-automation";
  const parentCategoryName = isAi ? "AI Automation" : "Enterprise Software";
  const parentCategoryPath = isAi
    ? "/ai-automation-company-india/"
    : "/custom-enterprise-software-development-india/";

  return `
    <div class="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <!-- SiteHeader -->
      <header class="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div class="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="/" class="flex min-w-0 items-center gap-3">
            <span class="flex min-w-0 flex-col leading-none">
              <span class="font-display text-lg font-extrabold tracking-normal text-foreground sm:text-xl">
                Yesp
              </span>
              <span class="hidden text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground min-[380px]:block">
                Corporation
              </span>
            </span>
          </a>
          <nav class="hidden items-center gap-6 text-xs font-semibold text-muted-foreground lg:flex">
            <a href="https://one.yespstudio.com/" target="_blank" rel="noreferrer" class="transition-colors hover:text-foreground">Yesp One</a>
            <a href="/#solutions" class="transition-colors hover:text-foreground">Solutions</a>
            <a href="/custom-enterprise-software-development-india/" class="transition-colors text-foreground font-bold">Enterprise Software</a>
            <a href="/ai-automation-company-india/" class="transition-colors text-foreground font-bold">AI Automation</a>
            <a href="/tech-expertise" class="transition-colors hover:text-foreground">Tech Expertise</a>
            <a href="/case-studies" class="transition-colors hover:text-foreground">Case Studies</a>
            <a href="/about" class="transition-colors hover:text-foreground">About</a>
            <a href="/contact" class="transition-colors hover:text-foreground">Contact</a>
          </nav>
          <div class="flex items-center gap-3">
            <a href="${bookingUrl}" target="_blank" rel="noreferrer" class="hidden sm:inline-flex items-center justify-center rounded-full bg-brand px-4 py-2 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-95 transition-opacity">
              ${escapeHtml(page.cta.buttonText)}
            </a>
          </div>
        </div>
      </header>

      <main class="overflow-x-hidden">
        <!-- Breadcrumb & Status Bar -->
        <div class="border-b border-border/50 bg-secondary/30">
          <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs text-muted-foreground sm:px-6">
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-medium">
              <a href="/" class="transition-colors hover:text-foreground">Home</a>
              <span>/</span>
              <a href="${parentCategoryPath}" class="transition-colors hover:text-foreground">${escapeHtml(parentCategoryName)}</a>
              <span>/</span>
              <span class="font-semibold text-foreground truncate max-w-[200px] sm:max-w-none">${escapeHtml(page.eyebrow)}</span>
            </nav>
            <div class="flex items-center gap-2">
              ${
                page.isPriorityPillar && page.priorityRank
                  ? `<span class="inline-flex items-center gap-1 rounded-full bg-accent/80 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                      Priority #${page.priorityRank}
                    </span>`
                  : ""
              }
              <span class="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                ${escapeHtml(page.searchIntent)} Intent
              </span>
            </div>
          </div>
        </div>

        <!-- Hero Section -->
        <section class="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-card/50 to-background py-14 sm:py-24">
          <div class="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div class="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              ${escapeHtml(page.eyebrow)}
            </div>

            <h1 class="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl text-foreground">
              ${escapeHtml(page.h1Title)}
            </h1>

            <p class="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-foreground/90 sm:text-xl">
              ${escapeHtml(page.openingHook)}
            </p>

            <p class="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-base">
              ${escapeHtml(page.quickSummary)}
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-4">
              <a href="${bookingUrl}" target="_blank" rel="noreferrer" class="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm">
                ${escapeHtml(page.cta.buttonText)} →
              </a>
              <a href="/unified-business-operations-platform/" class="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:text-sm">
                Explore Yesp One Platform ↗
              </a>
            </div>

            <div class="mt-10 grid gap-3 border-t border-border/60 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              <div class="flex items-start gap-2 text-xs font-semibold text-muted-foreground">
                <span>✓ 100% Source Code &amp; IP Ownership</span>
              </div>
              <div class="flex items-start gap-2 text-xs font-semibold text-muted-foreground">
                <span>✓ Zero Per-User Licensing Fees</span>
              </div>
              <div class="flex items-start gap-2 text-xs font-semibold text-muted-foreground">
                <span>✓ Discover → Design → Build → Integrate → Scale</span>
              </div>
              <div class="flex items-start gap-2 text-xs font-semibold text-muted-foreground">
                <span>✓ Direct Architect Access · Erode · Coimbatore · Bengaluru</span>
              </div>
            </div>
          </div>
        </section>

        <!-- GEO Direct Answers Section -->
        <section class="border-b border-border/60 bg-secondary/30 py-12 sm:py-16">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="rounded-3xl border border-primary/30 bg-card p-6 shadow-card sm:p-10">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4">
                <div>
                  <p class="text-xs font-bold uppercase tracking-widest text-primary">GEO Direct Answers</p>
                  <h2 class="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">Executive Operational Overview &amp; Direct Answers</h2>
                </div>
                <span class="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">Verified Knowledge Graph</span>
              </div>

              <div class="mt-6 rounded-2xl border border-border bg-background p-5">
                <p class="text-xs font-bold uppercase tracking-wider text-muted-foreground">What does Yesp Corporation do?</p>
                <blockquote class="mt-2 text-sm font-semibold leading-relaxed text-foreground sm:text-base border-l-2 border-primary pl-3">
                  "${escapeHtml(page.directAnswerBlock.whatYespDoes)}"
                </blockquote>
              </div>

              <div class="mt-6 grid gap-4 md:grid-cols-3">
                ${page.directAnswerBlock.keyQuestions
                  .map(
                    (item) => `
                  <article class="rounded-2xl border border-border bg-background p-5 flex flex-col justify-between">
                    <div>
                      <h3 class="text-sm font-bold text-foreground leading-snug">${escapeHtml(item.q)}</h3>
                      <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(item.a)}</p>
                    </div>
                  </article>
                `,
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Problems Solved -->
        <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div class="max-w-3xl">
            <p class="text-xs font-bold uppercase tracking-widest text-primary">Operational Challenges Solved</p>
            <h2 class="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
              Eliminate Operational Lag &amp; Expensive SaaS Bloat
            </h2>
          </div>
          <div class="mt-10 grid gap-6 md:grid-cols-3">
            ${page.problemsSolved
              .map(
                (item, idx) => `
              <div class="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col justify-between">
                <div>
                  <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-destructive/10 text-destructive font-bold text-sm">
                    0${idx + 1}
                  </div>
                  <h3 class="mt-4 text-base font-extrabold text-foreground leading-snug">${escapeHtml(item.title)}</h3>
                  <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(item.desc)}</p>
                </div>
                <div class="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-3.5">
                  <p class="text-[11px] font-bold text-primary">Yesp Impact:</p>
                  <p class="mt-0.5 text-xs font-semibold text-foreground">${escapeHtml(item.impact)}</p>
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        </section>

        <!-- Systems We Build -->
        <section class="border-y border-border/60 bg-secondary/20 py-14 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="max-w-2xl">
              <p class="text-xs font-bold uppercase tracking-widest text-primary">Systems We Engineer</p>
              <h2 class="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">
                Core Enterprise Software &amp; Automated Systems
              </h2>
            </div>
            <div class="mt-10 grid gap-6 md:grid-cols-3">
              ${page.systemsBuilt
                .map(
                  (sys) => `
                <div class="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col justify-between">
                  <div>
                    <h3 class="mt-2 text-lg font-extrabold text-foreground">${escapeHtml(sys.title)}</h3>
                    <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(sys.desc)}</p>
                  </div>
                  <div class="mt-6 border-t border-border/60 pt-4">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Core Capabilities</p>
                    <ul class="space-y-1.5">
                      ${sys.capabilities
                        .map(
                          (cap) => `
                        <li class="flex items-start gap-2 text-xs font-semibold text-foreground">
                          <span class="text-primary">✓</span>
                          <span>${escapeHtml(cap)}</span>
                        </li>
                      `,
                        )
                        .join("")}
                    </ul>
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Technical Modules (ERP/CRM, Workflow, AI Agents) -->
        <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div class="grid gap-8 lg:grid-cols-3">
            <div class="rounded-3xl border border-border bg-card p-6 shadow-card">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">ERP &amp; CRM Architecture</p>
              <h3 class="mt-2 text-lg font-extrabold text-foreground">${escapeHtml(page.erpCrmIntegration.title)}</h3>
              <p class="mt-2 text-xs text-muted-foreground">${escapeHtml(page.erpCrmIntegration.description)}</p>
              <ul class="mt-6 space-y-2.5 border-t border-border/60 pt-4">
                ${page.erpCrmIntegration.points.map((pt) => `<li class="text-xs text-foreground">✓ ${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </div>
            <div class="rounded-3xl border border-border bg-card p-6 shadow-card">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Workflow Automation</p>
              <h3 class="mt-2 text-lg font-extrabold text-foreground">${escapeHtml(page.workflowAutomation.title)}</h3>
              <p class="mt-2 text-xs text-muted-foreground">${escapeHtml(page.workflowAutomation.description)}</p>
              <ul class="mt-6 space-y-2.5 border-t border-border/60 pt-4">
                ${page.workflowAutomation.points.map((pt) => `<li class="text-xs text-foreground">✓ ${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </div>
            <div class="rounded-3xl border border-border bg-card p-6 shadow-card">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Autonomous AI Agents</p>
              <h3 class="mt-2 text-lg font-extrabold text-foreground">${escapeHtml(page.aiAgentIntegration.title)}</h3>
              <p class="mt-2 text-xs text-muted-foreground">${escapeHtml(page.aiAgentIntegration.description)}</p>
              <ul class="mt-6 space-y-2.5 border-t border-border/60 pt-4">
                ${page.aiAgentIntegration.points.map((pt) => `<li class="text-xs text-foreground">✓ ${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </section>

        <!-- Industry Use Cases -->
        <section class="border-t border-border/60 bg-secondary/30 py-14 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="grid gap-6 md:grid-cols-2">
              <div class="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
                <h3 class="text-lg font-extrabold text-foreground">${escapeHtml(page.industryUseCases.manufacturing.title)}</h3>
                <ul class="mt-6 space-y-3">
                  ${page.industryUseCases.manufacturing.points.map((pt) => `<li class="text-xs font-medium text-foreground sm:text-sm">✓ ${escapeHtml(pt)}</li>`).join("")}
                </ul>
              </div>
              <div class="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
                <h3 class="text-lg font-extrabold text-foreground">${escapeHtml(page.industryUseCases.supplyChainLogistics.title)}</h3>
                <ul class="mt-6 space-y-3">
                  ${page.industryUseCases.supplyChainLogistics.points.map((pt) => `<li class="text-xs font-medium text-foreground sm:text-sm">✓ ${escapeHtml(pt)}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- Custom vs SaaS Comparison -->
        <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 class="text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">Why Custom Software vs Generic SaaS</h2>
          <div class="mt-8 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs sm:text-sm">
                <thead class="border-b border-border/80 bg-secondary/50 font-bold uppercase tracking-wider text-muted-foreground text-[11px]">
                  <tr>
                    <th class="p-4 sm:p-5 w-1/4">Evaluation Factor</th>
                    <th class="p-4 sm:p-5 w-3/8 text-primary bg-primary/5">Yesp Custom Enterprise Approach</th>
                    <th class="p-4 sm:p-5 w-3/8">Generic Off-The-Shelf SaaS</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-border/60">
                  ${page.customVsSaasComparison
                    .map(
                      (row) => `
                    <tr>
                      <td class="p-4 sm:p-5 font-bold text-foreground">${escapeHtml(row.feature)}</td>
                      <td class="p-4 sm:p-5 font-medium text-foreground bg-primary/5">✓ ${escapeHtml(row.customApproach)}</td>
                      <td class="p-4 sm:p-5 text-muted-foreground">✗ ${escapeHtml(row.genericSaas)}</td>
                    </tr>
                  `,
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- 5-Step Delivery Standard -->
        <section class="border-t border-border/60 bg-secondary/20 py-14 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <p class="text-xs font-bold uppercase tracking-widest text-primary">Engineering Standard</p>
            <h2 class="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground">Discover → Design → Build → Integrate → Scale</h2>
            <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 text-left">
              ${page.methodologySteps
                .map(
                  (step) => `
                <div class="rounded-3xl border border-border bg-card p-5 shadow-card">
                  <span class="text-xs font-extrabold text-primary">${escapeHtml(step.step)}</span>
                  <h3 class="mt-2 text-base font-extrabold text-foreground">${escapeHtml(step.name)}</h3>
                  <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(step.desc)}</p>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- Verified Case Study -->
        <section class="border-t border-border/60 bg-secondary/30 py-14 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="rounded-3xl bg-card border border-border p-6 sm:p-10 shadow-card">
              <p class="text-xs font-bold uppercase tracking-widest text-primary">Verified Case Study</p>
              <h2 class="mt-1 text-xl font-extrabold sm:text-3xl text-foreground">${escapeHtml(page.caseStudy.client)}</h2>
              <div class="mt-8 grid gap-6 md:grid-cols-3">
                <div class="rounded-2xl border border-border bg-background p-5">
                  <p class="text-xs font-bold uppercase tracking-wider text-destructive">The Challenge</p>
                  <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(page.caseStudy.challenge)}</p>
                </div>
                <div class="rounded-2xl border border-border bg-background p-5">
                  <p class="text-xs font-bold uppercase tracking-wider text-primary">Yesp Solution</p>
                  <p class="mt-2 text-xs leading-relaxed text-muted-foreground">${escapeHtml(page.caseStudy.solution)}</p>
                </div>
                <div class="rounded-2xl border border-primary/30 bg-primary/5 p-5">
                  <p class="text-xs font-bold uppercase tracking-wider text-primary">Quantifiable Impact</p>
                  <p class="mt-2 text-xs font-semibold leading-relaxed text-foreground">${escapeHtml(page.caseStudy.result)}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- FAQs -->
        <section class="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 class="text-2xl font-extrabold tracking-tight sm:text-4xl text-foreground text-center">Frequently Asked Questions</h2>
          <div class="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8 space-y-4">
            ${page.faqs
              .map(
                (faq) => `
              <details open class="border-b border-border/70 pb-4 last:border-0">
                <summary class="cursor-pointer text-sm font-bold text-foreground py-2 hover:text-primary">
                  ${escapeHtml(faq.q)}
                </summary>
                <div class="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  ${escapeHtml(faq.a)}
                </div>
              </details>
            `,
              )
              .join("")}
          </div>
        </section>

        <!-- Discovery Call CTA Section -->
        <section class="border-t border-border/60 bg-gradient-to-b from-secondary/40 to-background py-14 sm:py-24">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div class="rounded-3xl bg-brand p-8 text-primary-foreground shadow-elevated sm:p-12">
              <p class="text-xs font-bold uppercase tracking-widest opacity-80">Technology Discovery</p>
              <h2 class="mt-2 text-2xl font-extrabold sm:text-4xl text-primary-foreground">
                ${escapeHtml(page.cta.headline)}
              </h2>
              <p class="mt-3 max-w-2xl text-sm leading-relaxed opacity-95 sm:text-base">
                ${escapeHtml(page.cta.description)}
              </p>
              <div class="mt-8 flex flex-wrap items-center gap-4">
                <a href="${bookingUrl}" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-xs font-extrabold text-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm">
                  ${escapeHtml(page.cta.buttonText)} →
                </a>
                <a href="/founder" class="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-white/20 sm:text-sm">
                  Meet Srinithin Somasundaram ↗
                </a>
              </div>
              <p class="mt-4 text-xs opacity-75">${escapeHtml(page.cta.subtext)}</p>
            </div>
          </div>
        </section>
      </main>

      <!-- SiteFooter -->
      <footer class="surface-ink border-t border-white/10 text-white">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
          <div class="grid gap-10 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
            <div class="md:col-span-3 space-y-4">
              <span class="font-display text-xl font-extrabold tracking-tight">Yesp Corporation</span>
              <p class="text-sm opacity-75 max-w-sm leading-relaxed">
                Make Better Happen. Enterprise Software, AI &amp; Automation for global businesses.
              </p>
              <div class="space-y-2 pt-1 text-xs opacity-70 font-medium">
                <p>Erode · Coimbatore · Bengaluru</p>
                <a href="mailto:hello@yespstudio.com" class="hover:text-white transition-colors">hello@yespstudio.com</a>
              </div>
            </div>
            <div class="md:col-span-2 space-y-3">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Company</p>
              <ul class="space-y-2.5 text-sm opacity-80 font-medium">
                <li><a href="/about" class="hover:opacity-100 transition-opacity">About Yesp</a></li>
                <li><a href="/vision" class="hover:opacity-100 transition-opacity">Vision &amp; Mission</a></li>
                <li><a href="/founder" class="hover:opacity-100 transition-opacity">Founder Profile</a></li>
                <li><a href="/press" class="hover:opacity-100 transition-opacity">Press Center</a></li>
                <li><a href="/careers" class="hover:opacity-100 transition-opacity">Remote Careers</a></li>
              </ul>
            </div>
            <div class="md:col-span-3 space-y-3">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Enterprise Capabilities</p>
              <ul class="space-y-2.5 text-sm opacity-80 font-medium">
                <li><a href="/custom-enterprise-software-development-india/" class="hover:opacity-100 transition-opacity">Custom Enterprise Software</a></li>
                <li><a href="/ai-automation-company-india/" class="hover:opacity-100 transition-opacity">AI Automation India</a></li>
                <li><a href="/enterprise-ai-agent-development/" class="hover:opacity-100 transition-opacity">Enterprise AI Agents</a></li>
                <li><a href="/enterprise-workflow-automation-india/" class="hover:opacity-100 transition-opacity">Workflow Automation</a></li>
                <li><a href="/custom-erp-software-development-india/" class="hover:opacity-100 transition-opacity">Custom ERP India</a></li>
              </ul>
            </div>
            <div class="md:col-span-4 space-y-3">
              <p class="text-xs font-bold uppercase tracking-wider text-primary">Industries &amp; Platform</p>
              <ul class="space-y-2.5 text-sm opacity-80 font-medium">
                <li><a href="/manufacturing-software-development-india/" class="hover:opacity-100 transition-opacity">Manufacturing Software</a></li>
                <li><a href="/supply-chain-software-development-india/" class="hover:opacity-100 transition-opacity">Supply Chain Software</a></li>
                <li><a href="/unified-business-operations-platform/" class="hover:opacity-100 transition-opacity font-bold text-primary">Yesp One Platform</a></li>
                <li><a href="/sap-consulting-india/" class="hover:opacity-100 transition-opacity">SAP Practice</a></li>
              </ul>
            </div>
          </div>
          <div class="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs opacity-60">
            <p>© ${new Date().getFullYear()} Yesp Corporation. All rights reserved.</p>
            <div class="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
              <a href="/sitelinks" class="hover:opacity-100 transition-opacity">Sitelinks Directory</a>
              <span>·</span>
              <a href="/cookies" class="hover:opacity-100 transition-opacity">Cookie Policy</a>
              <span>·</span>
              <a href="/sitemap.xml" class="hover:opacity-100 transition-opacity">sitemap.xml</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `;
}

function updateSitemap() {
  const sitemapPath = path.join(PUBLIC_DIR, "sitemap.xml");
  const distSitemapPath = path.join(DIST_DIR, "sitemap.xml");
  const today = "2026-10-05";

  // Base corporate URLs
  const corporateUrls = [
    { loc: "https://yespstudio.com/", priority: "1.0", changefreq: "daily" },
    { loc: "https://yespstudio.com/vision", priority: "0.85", changefreq: "monthly" },
    { loc: "https://yespstudio.com/about", priority: "0.90", changefreq: "weekly" },
    { loc: "https://yespstudio.com/founder", priority: "0.90", changefreq: "weekly" },
    { loc: "https://yespstudio.com/contact", priority: "0.80", changefreq: "monthly" },
    { loc: "https://yespstudio.com/case-studies", priority: "0.90", changefreq: "weekly" },
    { loc: "https://yespstudio.com/careers", priority: "0.70", changefreq: "weekly" },
    { loc: "https://yespstudio.com/yesp-one", priority: "0.90", changefreq: "weekly" },
    { loc: "https://yespstudio.com/tech-expertise", priority: "0.80", changefreq: "weekly" },
    { loc: "https://yespstudio.com/services", priority: "0.90", changefreq: "weekly" },
    { loc: "https://yespstudio.com/services/digital", priority: "0.85", changefreq: "weekly" },
    { loc: "https://yespstudio.com/services/ai-labs", priority: "0.85", changefreq: "weekly" },
    { loc: "https://yespstudio.com/services/growth", priority: "0.85", changefreq: "weekly" },
    { loc: "https://yespstudio.com/articles", priority: "0.80", changefreq: "weekly" },
    { loc: "https://yespstudio.com/press", priority: "0.80", changefreq: "weekly" },
    { loc: "https://yespstudio.com/solutions", priority: "0.85", changefreq: "weekly" },
    { loc: "https://yespstudio.com/sitelinks", priority: "0.85", changefreq: "weekly" },
  ];

  // Map SAP pages with high priority for commercial pillars.
  const sapUrls = allSapPages.map((page) => {
    const isTop10 = page.isPriorityPillar && page.priorityRank && page.priorityRank <= 10;
    const priority = isTop10 ? "0.96" : "0.91";
    return {
      loc: page.seo.canonical,
      priority,
      changefreq: "weekly",
    };
  });

  const urpassUrls = allUrpassPages.map((page) => ({
    loc: `https://yespstudio.com${page.path}`,
    priority: page.path === "/urpass/" ? "0.92" : "0.88",
    changefreq: "weekly",
  }));

  // 25 Commercial SEO + GEO Pages (5 October 2026 Batch)
  const commercialUrls = allCommercialPages.map((page) => {
    const isPriorityMoney = page.isPriorityPillar && page.priorityRank && page.priorityRank <= 10;
    const priority = isPriorityMoney ? "0.96" : "0.92";
    return {
      loc: page.seo.canonical,
      priority,
      changefreq: "weekly",
    };
  });

  const allUrls = [...corporateUrls, ...commercialUrls, ...sapUrls, ...urpassUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  fs.writeFileSync(sitemapPath, xml, "utf-8");
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(distSitemapPath, xml, "utf-8");
  }
  console.log(
    `[prerender-sap] Updated sitemap with ${allUrls.length} total URLs (${allCommercialPages.length} Commercial SEO URLs, ${allSapPages.length} SAP URLs, ${allUrpassPages.length} UrPass URLs)`,
  );
}

function updateRedirects() {
  const redirectsContent = `/*    /index.html   200\n`;
  const pubRedirects = path.join(PUBLIC_DIR, "_redirects");
  const distRedirects = path.join(DIST_DIR, "_redirects");

  fs.writeFileSync(pubRedirects, redirectsContent, "utf-8");
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(distRedirects, redirectsContent, "utf-8");
  }
  console.log(`[prerender-sap] Updated _redirects to 200 (allow direct static file serving)`);
}

async function main() {
  console.log(
    `[prerender-sap] Starting static HTML generation for ${allCommercialPages.length} Commercial SEO + ${allSapPages.length} SAP pages...`,
  );

  const templatePath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error(`[prerender-sap] ERROR: dist/index.html not found! Run 'vite build' first.`);
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, "utf-8");
  let totalFilesGenerated = 0;

  // 1. Prerender 25 Commercial SEO + GEO Pages
  for (const page of allCommercialPages) {
    const pageHtml = renderCommercialPageHtml(page);
    const schemas = generateCommercialSchemas(page);

    let html = baseTemplate.replace(
      /<title>[^<]*<\/title>/i,
      `<title>${escapeHtml(page.seo.metaTitle)}</title>`,
    );

    if (/<meta\s+name="description"/i.test(html)) {
      html = html.replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${escapeHtml(page.seo.metaDescription)}" />`,
      );
    } else {
      html = html.replace(
        "</head>",
        `  <meta name="description" content="${escapeHtml(page.seo.metaDescription)}" />\n</head>`,
      );
    }

    if (/<link\s+rel="canonical"/i.test(html)) {
      html = html.replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/i,
        `<link rel="canonical" href="${page.seo.canonical}" />`,
      );
    } else {
      html = html.replace(
        "</head>",
        `  <link rel="canonical" href="${page.seo.canonical}" />\n</head>`,
      );
    }

    if (page.seo.keywords) {
      if (/<meta\s+name="keywords"/i.test(html)) {
        html = html.replace(
          /<meta\s+name="keywords"[\s\S]*?\/>/i,
          `<meta name="keywords" content="${escapeHtml(page.seo.keywords)}" />`,
        );
      } else {
        html = html.replace(
          "</head>",
          `  <meta name="keywords" content="${escapeHtml(page.seo.keywords)}" />\n</head>`,
        );
      }
    }

    html = html.replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtml(page.seo.metaTitle)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtml(page.seo.metaDescription)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${page.seo.canonical}" />`,
    );

    html = html.replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${escapeHtml(page.seo.metaTitle)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${escapeHtml(page.seo.metaDescription)}" />`,
    );

    const schemaScript = `\n  <script type="application/ld+json" id="__yesp_page_jsonld__">\n${JSON.stringify(
      schemas,
      null,
      2,
    )}\n  </script>\n`;

    html = html.replace("</head>", `${schemaScript}</head>`);
    html = html.replace('<div id="root"></div>', `<div id="root">${pageHtml}</div>`);

    const targetPaths = new Set<string>();
    targetPaths.add(page.path.replace(/\/$/, ""));
    targetPaths.add(page.path);
    if (page.aliases) {
      page.aliases.forEach((a) => {
        targetPaths.add(a.replace(/\/$/, ""));
        targetPaths.add(a);
      });
    }

    for (const p of targetPaths) {
      const cleanPath = p.replace(/^\//, "").replace(/\/$/, "");
      const outputDir = path.join(DIST_DIR, cleanPath);
      fs.mkdirSync(outputDir, { recursive: true });
      const outputFile = path.join(outputDir, "index.html");
      fs.writeFileSync(outputFile, html, "utf-8");
      totalFilesGenerated++;
    }
  }

  // 2. Prerender 25 SAP Pages
  for (const page of allSapPages) {
    const pageHtml = renderPageHtml(page);
    const schemas = generateSapSchemas(page);

    let html = baseTemplate.replace(
      /<title>[^<]*<\/title>/i,
      `<title>${escapeHtml(page.seo.metaTitle)}</title>`,
    );

    if (/<meta\s+name="description"/i.test(html)) {
      html = html.replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${escapeHtml(page.seo.metaDescription)}" />`,
      );
    } else {
      html = html.replace(
        "</head>",
        `  <meta name="description" content="${escapeHtml(page.seo.metaDescription)}" />\n</head>`,
      );
    }

    if (/<link\s+rel="canonical"/i.test(html)) {
      html = html.replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/i,
        `<link rel="canonical" href="${page.seo.canonical}" />`,
      );
    } else {
      html = html.replace(
        "</head>",
        `  <link rel="canonical" href="${page.seo.canonical}" />\n</head>`,
      );
    }

    if (page.seo.keywords) {
      if (/<meta\s+name="keywords"/i.test(html)) {
        html = html.replace(
          /<meta\s+name="keywords"[\s\S]*?\/>/i,
          `<meta name="keywords" content="${escapeHtml(page.seo.keywords)}" />`,
        );
      } else {
        html = html.replace(
          "</head>",
          `  <meta name="keywords" content="${escapeHtml(page.seo.keywords)}" />\n</head>`,
        );
      }
    }

    html = html.replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtml(page.seo.metaTitle)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtml(page.seo.metaDescription)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${page.seo.canonical}" />`,
    );

    html = html.replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${escapeHtml(page.seo.metaTitle)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${escapeHtml(page.seo.metaDescription)}" />`,
    );

    const schemaScript = `\n  <script type="application/ld+json" id="__yesp_page_jsonld__">\n${JSON.stringify(
      schemas,
      null,
      2,
    )}\n  </script>\n`;

    html = html.replace("</head>", `${schemaScript}</head>`);
    html = html.replace('<div id="root"></div>', `<div id="root">${pageHtml}</div>`);

    const targetPaths = new Set<string>();
    targetPaths.add(page.path.replace(/\/$/, ""));
    targetPaths.add(page.path);
    if (page.aliases) {
      page.aliases.forEach((a) => {
        targetPaths.add(a.replace(/\/$/, ""));
        targetPaths.add(a);
      });
    }

    for (const p of targetPaths) {
      const cleanPath = p.replace(/^\//, "").replace(/\/$/, "");
      const outputDir = path.join(DIST_DIR, cleanPath);
      fs.mkdirSync(outputDir, { recursive: true });
      const outputFile = path.join(outputDir, "index.html");
      fs.writeFileSync(outputFile, html, "utf-8");
      totalFilesGenerated++;
    }
  }

  console.log(
    `[prerender-sap] Successfully generated ${totalFilesGenerated} static HTML files across ${allCommercialPages.length} Commercial SEO + ${allSapPages.length} SAP pages & aliases!`,
  );

  updateSitemap();
  updateRedirects();
}

main().catch((err) => {
  console.error("[prerender-sap] Failed:", err);
  process.exit(1);
});
