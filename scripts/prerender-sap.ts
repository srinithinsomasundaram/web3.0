import fs from "node:fs";
import path from "node:path";
import { allSapPages, generateSapSchemas } from "../src/lib/sap-pages";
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
              ${escapeHtml(page.cta.primaryCtaText || "Book SAP Consultation")}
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
                ${escapeHtml(page.cta.primaryCtaText || "Book SAP Consultation")}
              </a>
              <a
                href="#assessment"
                class="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:px-7 sm:py-4 sm:text-sm shadow-sm"
              >
                ${escapeHtml(page.cta.secondaryCtaText || "Discuss Your SAP Requirement")}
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
                  Tell us what you're trying to improve, automate, or integrate. Our senior enterprise architects will review your landscape and blueprint an actionable implementation roadmap within 48 hours.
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
                      Book Live Architecture Consultation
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
                  High-Value Consultation
                </span>
                <h2 class="text-2xl font-extrabold leading-tight sm:text-4xl">
                  ${escapeHtml(page.cta.leadMagnetTitle)}
                </h2>
                <p class="text-xs leading-relaxed opacity-95 sm:text-base">
                  ${escapeHtml(page.cta.leadMagnetSubtitle)}
                </p>

                <div class="flex flex-wrap items-center gap-3 pt-4">
                  <a
                    href="${bookingUrl}"
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex items-center justify-center gap-2 rounded-full bg-background px-7 py-3.5 text-xs font-extrabold text-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-sm"
                  >
                    ${escapeHtml(page.cta.primaryCtaText || "Book SAP Consultation")}
                  </a>
                  <a
                    href="#assessment"
                    class="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-white/20 sm:px-7 sm:py-4 sm:text-sm"
                  >
                    ${escapeHtml(page.cta.secondaryCtaText || "Discuss Your SAP Requirement")}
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
                <p class="text-xs text-white/70 mt-0.5">Senior-led SAP consulting across procurement, finance, sales, and system integrations.</p>
              </div>
              <a href="/sap-consulting-india/" class="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-white transition-colors">
                <span>Explore 35 Revenue-Focused SAP Pages ↗</span>
              </a>
            </div>
            <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-xs text-white/70 pt-2">
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">SAP Procurement</p>
                <ul class="space-y-1">
                  <li><a href="/sap-procurement-consulting-india" class="hover:text-white">SAP Procurement Consulting</a></li>
                  <li><a href="/sap-source-to-pay-consulting" class="hover:text-white">Source to Pay Consulting</a></li>
                  <li><a href="/sap-purchase-management-consulting" class="hover:text-white">Purchase Management</a></li>
                  <li><a href="/sap-procurement-process-automation" class="hover:text-white">Procurement Automation</a></li>
                  <li><a href="/sap-purchase-order-automation" class="hover:text-white">Purchase Order Automation</a></li>
                  <li><a href="/sap-procurement-integration-services" class="hover:text-white">Procurement Integration</a></li>
                </ul>
              </div>
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">SAP Finance</p>
                <ul class="space-y-1">
                  <li><a href="/sap-finance-consulting-india" class="hover:text-white">SAP Finance Consulting</a></li>
                  <li><a href="/sap-finance-transformation-services" class="hover:text-white">Finance Transformation</a></li>
                  <li><a href="/sap-accounting-automation" class="hover:text-white">Accounting Automation</a></li>
                  <li><a href="/sap-finance-process-automation" class="hover:text-white">Finance Process Automation</a></li>
                  <li><a href="/sap-finance-integration-services" class="hover:text-white">Financial Integration APIs</a></li>
                  <li><a href="/sap-s4hana-finance-consulting" class="hover:text-white">S/4HANA Finance Consulting</a></li>
                </ul>
              </div>
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">SAP Sales</p>
                <ul class="space-y-1">
                  <li><a href="/sap-sales-consulting-india" class="hover:text-white">SAP Sales Consulting</a></li>
                  <li><a href="/sap-order-to-cash-consulting" class="hover:text-white">Order to Cash Consulting</a></li>
                  <li><a href="/sap-sales-process-automation" class="hover:text-white">Sales Process Automation</a></li>
                  <li><a href="/sap-order-management-consulting" class="hover:text-white">Order Management &amp; Portals</a></li>
                  <li><a href="/sap-sales-order-automation" class="hover:text-white">Sales Order Automation</a></li>
                  <li><a href="/sap-sales-integration-services" class="hover:text-white">Sales Integration APIs</a></li>
                </ul>
              </div>
              <div class="space-y-1.5">
                <p class="font-bold text-white text-[11px] uppercase tracking-wider">SAP Integration &amp; Hubs</p>
                <ul class="space-y-1">
                  <li><a href="/sap-integration-services-india" class="hover:text-white">SAP Integration Services</a></li>
                  <li><a href="/sap-api-integration-services" class="hover:text-white">API Integration Services</a></li>
                  <li><a href="/sap-btp-integration-services" class="hover:text-white">BTP Integration Services</a></li>
                  <li><a href="/sap-integration-suite-consulting" class="hover:text-white">Integration Suite Consulting</a></li>
                  <li><a href="/sap-custom-application-development" class="hover:text-white">Custom App Development</a></li>
                  <li class="pt-1 text-[11px] text-white/90">
                    <a href="/sap-consulting-company-bangalore" class="hover:text-white">Bangalore</a> · <a href="/sap-consulting-company-coimbatore" class="hover:text-white">Coimbatore</a> · <a href="/sap-consulting-company-chennai" class="hover:text-white">Chennai</a> · <a href="/uae/sap-consulting-company" class="hover:text-white">UAE</a> · <a href="/uk/sap-consulting-company" class="hover:text-white">UK</a>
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

function updateSitemap() {
  const sitemapPath = path.join(PUBLIC_DIR, "sitemap.xml");
  const distSitemapPath = path.join(DIST_DIR, "sitemap.xml");
  const today = new Date().toISOString().split("T")[0];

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

  // Map 35 SAP pages with high priority
  const sapUrls = allSapPages.map((page) => {
    const isTop10 = page.isPriorityPillar && page.priorityRank && page.priorityRank <= 10;
    const priority = isTop10 ? "0.96" : "0.91";
    return {
      loc: page.seo.canonical,
      priority,
      changefreq: "weekly",
    };
  });

  const allUrls = [...corporateUrls, ...sapUrls];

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
    `[prerender-sap] Updated sitemap with ${allUrls.length} total URLs (${allSapPages.length} SAP URLs)`,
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
  console.log("[prerender-sap] Starting static HTML generation for 35 SAP SEO & GEO pages...");

  const templatePath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error(`[prerender-sap] ERROR: dist/index.html not found! Run 'vite build' first.`);
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, "utf-8");
  let totalFilesGenerated = 0;

  for (const page of allSapPages) {
    const pageHtml = renderPageHtml(page);
    const schemas = generateSapSchemas(page);

    // Replace title
    let html = baseTemplate.replace(
      /<title>[^<]*<\/title>/i,
      `<title>${escapeHtml(page.seo.metaTitle)}</title>`,
    );

    // Replace or insert meta description
    if (html.includes('<meta name="description"')) {
      html = html.replace(
        /<meta name="description" content="[^"]*"/i,
        `<meta name="description" content="${escapeHtml(page.seo.metaDescription)}"`,
      );
    } else {
      html = html.replace(
        "</head>",
        `  <meta name="description" content="${escapeHtml(page.seo.metaDescription)}" />\n</head>`,
      );
    }

    // Replace or insert canonical link
    if (html.includes('<link rel="canonical"')) {
      html = html.replace(
        /<link rel="canonical" href="[^"]*"/i,
        `<link rel="canonical" href="${page.seo.canonical}"`,
      );
    } else {
      html = html.replace(
        "</head>",
        `  <link rel="canonical" href="${page.seo.canonical}" />\n</head>`,
      );
    }

    // Replace or insert keywords
    if (page.seo.keywords) {
      if (html.includes('<meta name="keywords"')) {
        html = html.replace(
          /<meta name="keywords" content="[^"]*"/i,
          `<meta name="keywords" content="${escapeHtml(page.seo.keywords)}"`,
        );
      } else {
        html = html.replace(
          "</head>",
          `  <meta name="keywords" content="${escapeHtml(page.seo.keywords)}" />\n</head>`,
        );
      }
    }

    // Update Open Graph tags
    html = html.replace(
      /<meta property="og:title" content="[^"]*"/i,
      `<meta property="og:title" content="${escapeHtml(page.seo.metaTitle)}"`,
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"/i,
      `<meta property="og:description" content="${escapeHtml(page.seo.metaDescription)}"`,
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"/i,
      `<meta property="og:url" content="${page.seo.canonical}"`,
    );

    // Update Twitter tags
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"/i,
      `<meta name="twitter:title" content="${escapeHtml(page.seo.metaTitle)}"`,
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"/i,
      `<meta name="twitter:description" content="${escapeHtml(page.seo.metaDescription)}"`,
    );

    // Inject JSON-LD Schema
    const schemaScript = `\n  <script type="application/ld+json" id="__yesp_page_jsonld__">\n${JSON.stringify(
      schemas,
      null,
      2,
    )}\n  </script>\n`;

    html = html.replace("</head>", `${schemaScript}</head>`);

    // Inject full pre-rendered HTML into #root
    html = html.replace('<div id="root"></div>', `<div id="root">${pageHtml}</div>`);

    // Determine all output paths (canonical + aliases)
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
    `[prerender-sap] Successfully generated ${totalFilesGenerated} static HTML files across 35 SAP pages & aliases!`,
  );

  updateSitemap();
  updateRedirects();
}

main().catch((err) => {
  console.error("[prerender-sap] Failed:", err);
  process.exit(1);
});
