import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { bookingUrl } from "@/lib/links";
import { allSapPages, type SapPageGroup } from "@/lib/sap-pages";
import {
  Compass,
  Building2,
  Layers,
  BookOpen,
  Newspaper,
  Briefcase,
  ArrowRight,
  Globe,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

interface SiteCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  links: Array<{
    name: string;
    path: string;
    desc: string;
    isExternal?: boolean;
  }>;
}

const siteCategories: SiteCategory[] = [
  {
    title: "Core Corporate Pages",
    icon: Building2,
    links: [
      {
        name: "Homepage (Executive Portal)",
        path: "/",
        desc: "Main corporate overview, 3 core industries, and active pipeline.",
      },
      {
        name: "Technical Expertise & Architecture",
        path: "/tech-expertise",
        desc: "Core technical stack across Backend, Autonomous AI, Cloud Infra, Frontend, and Data Sync.",
      },
      {
        name: "About Yesp Corporation",
        path: "/about",
        desc: "Corporate slogan 'Make Better Happen.', brand story, and regional lineage.",
      },
      {
        name: "Founder Profile (Srinithin Somasundaram)",
        path: "/founder",
        desc: "Founder biography, leadership principles, and tech vision.",
      },
      {
        name: "Selected Client Work & Proof",
        path: "/case-studies",
        desc: "Enterprise case studies and system performance proof.",
      },
      {
        name: "100% Remote Careers",
        path: "/careers",
        desc: "Open positions and candidate application portal.",
      },
      {
        name: "Contact & Discovery Call",
        path: "/contact",
        desc: "Direct executive contact and booking calendar.",
      },
      {
        name: "Cookie & Privacy Policy",
        path: "/cookies",
        desc: "Data privacy practices and cookie management.",
      },
    ],
  },
  {
    title: "Service Capabilities",
    icon: Layers,
    links: [
      {
        name: "Yesp Digital (Enterprise Software)",
        path: "/services/digital",
        desc: "Custom core software, business portals, and API integrations.",
      },
      {
        name: "Yesp AI Labs (Applied AI Agents)",
        path: "/services/ai-labs",
        desc: "Autonomous AI agents, document intelligence, and voice AI.",
      },
      {
        name: "Yesp Growth (Lead Systems & GEO)",
        path: "/services/growth",
        desc: "Search engine & generative engine optimization.",
      },
    ],
  },
  {
    title: "Executive Articles & Insights",
    icon: BookOpen,
    links: [
      {
        name: "Executive Articles Directory",
        path: "/articles",
        desc: "Full index of technology essays and operational blueprints.",
      },
      {
        name: "Yesp Corp Global: Engineering & AI Delivery",
        path: "/articles/yesp-corp-global-engineering-and-ai-delivery",
        desc: "Global delivery model from Erode, Coimbatore, and Bengaluru.",
      },
      {
        name: "The 'Make Better Happen' Framework",
        path: "/articles/the-make-better-happen-engineering-framework",
        desc: "Operational engineering standard for core software.",
      },
      {
        name: "Eliminating Data Silos (Zero-Latency ERP)",
        path: "/articles/eliminating-data-silos-with-zero-latency-integrations",
        desc: "Cross-system real-time database synchronization.",
      },
      {
        name: "Erode, Coimbatore & Bengaluru Tech Lineage",
        path: "/articles/eroded-coimbatore-bengaluru-tech-lineage",
        desc: "Regional manufacturing grit and software scale.",
      },
      {
        name: "Deploying Practical AI Agents in Enterprise",
        path: "/articles/practical-ai-agents-in-enterprise-workflows",
        desc: "Moving from LLM chatbots to ROI-driven autonomous agents.",
      },
      {
        name: "Custom Software Backbones vs SaaS Bloat",
        path: "/articles/building-custom-enterprise-software-vs-saas",
        desc: "Why scaling companies replace fragmented SaaS subscriptions.",
      },
    ],
  },
  {
    title: "Official Press Releases & Newsroom",
    icon: Newspaper,
    links: [
      {
        name: "Official Press Center Index",
        path: "/press",
        desc: "Corporate announcements, media room, and press statements.",
      },
      {
        name: "Yesp Corp Global Expansion & AI Infrastructure",
        path: "/press/yesp-corp-global-expansion-and-ai-infrastructure",
        desc: "Official press release on international AI operations expansion.",
      },
      {
        name: "Srinithin Somasundaram Keynote on Future of AI",
        path: "/press/srinithin-somasundaram-keynote-future-of-ai",
        desc: "Executive address on practical AI and software architecture.",
      },
      {
        name: "Make Better Happen Operational Standard",
        path: "/press/make-better-happen-initiative",
        desc: "Announcement of zero-complexity integration framework.",
      },
      {
        name: "Global Expansion in Bengaluru Tech Corridor",
        path: "/press/global-expansion-bengaluru",
        desc: "Strategic expansion into Bengaluru technology corridor.",
      },
      {
        name: "Autonomous Enterprise AI Platform Release",
        path: "/press/ai-automation-launch",
        desc: "Official launch of Yesp AI Labs autonomous agent engine.",
      },
    ],
  },
  {
    title: "Official Social & Corporate Channels",
    icon: Globe,
    links: [
      {
        name: "LinkedIn (Yesp Studio)",
        path: "https://www.linkedin.com/company/yespstudio",
        desc: "Official company network, corporate announcements, and client case studies.",
        isExternal: true,
      },
      {
        name: "Instagram (@yespstudio)",
        path: "https://www.instagram.com/yespstudio",
        desc: "Behind the scenes engineering, remote culture, and corporate updates.",
        isExternal: true,
      },
    ],
  },
];

const sapCategoryLabels: Record<string, string> = {
  core: "Core SAP & S/4HANA Consulting",
  procurement: "SAP Procurement — Source-to-Pay & Purchase Management",
  finance: "SAP Finance — Finance & Accounting Transformation",
  sales: "SAP Sales — Order-to-Cash & Sales Operations",
  "btp-integration": "SAP Integration — APIs, Automation & Custom Apps",
  location: "Local & International Practice Hubs",
};

const sapCategoryKeys = ["core", "procurement", "finance", "sales", "btp-integration", "location"];

export default function SitelinksPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <main className="overflow-x-hidden">
        {/* Header Banner */}
        <section className="border-b border-border/60 bg-gradient-to-b from-background via-card to-background py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground shadow-sm">
              <Compass className="h-3.5 w-3.5 text-primary" /> Navigation Directory & Site Map
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight md:text-5xl leading-tight text-foreground">
              Yesp Corporation Sitelinks
            </h1>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed md:text-base max-w-2xl">
              Explore the complete directory of official pages, service capabilities, executive
              articles, and press announcements published by Yesp Corporation Global Team across
              Erode, Coimbatore, and Bengaluru.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground border-t border-border/60 pt-4">
              <span className="flex items-center gap-1 text-foreground font-semibold">
                <Globe className="h-3.5 w-3.5 text-primary" /> 25 Total Active Pages
              </span>
              <span>·</span>
              <span>XML Sitemap & Crawler Verified</span>
              <span>·</span>
              <span>100% Remote Global Operations</span>
            </div>
          </div>
        </section>

        {/* Directory Grid */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-20">
          <div className="grid gap-10 md:grid-cols-2">
            {siteCategories.map((cat) => {
              const IconComp = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 border-b border-border/60 pb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand/10 text-primary font-bold">
                        <IconComp className="h-5 w-5" />
                      </div>
                      <h2 className="text-xl font-bold text-foreground">{cat.title}</h2>
                    </div>

                    <ul className="space-y-4">
                      {cat.links.map((item) => (
                        <li key={item.path} className="group">
                          {item.isExternal ? (
                            <a
                              href={item.path}
                              target="_blank"
                              rel="noreferrer"
                              className="block rounded-2xl border border-transparent p-3 transition-colors hover:border-border hover:bg-secondary/40"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5">
                                  {item.name}
                                </span>
                                <ExternalLink className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary shrink-0" />
                              </div>
                              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                                {item.desc}
                              </p>
                            </a>
                          ) : (
                            <Link
                              to={item.path}
                              className="block rounded-2xl border border-transparent p-3 transition-colors hover:border-border hover:bg-secondary/40"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5">
                                  {item.name}
                                </span>
                                <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary shrink-0" />
                              </div>
                              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                                {item.desc}
                              </p>
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* SAP SEO / GEO Directory - Complete 50 Commercial Pages */}
          <div className="mt-12 rounded-3xl border border-border bg-secondary/20 p-6 shadow-card sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  35 Revenue-Focused SAP SEO &amp; GEO Architecture
                </p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Explore SAP Consulting Pages by Service
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Complete 35-page network structured for high-intent search queries and AI engine
                  citations across procurement, finance, sales, integration, and regional practice
                  hubs.
                </p>
              </div>
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-xs">
                <p className="font-bold text-primary">Top 10 Priority Pages</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Pushed hardest for commercial buyer intent &amp; GEO citations.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {sapCategoryKeys.map((catKey) => {
                const categoryPages = allSapPages.filter((item) => item.category === catKey);
                if (categoryPages.length === 0) return null;

                return (
                  <div
                    key={catKey}
                    className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                      <h3 className="text-sm font-extrabold text-foreground">
                        {sapCategoryLabels[catKey]}
                      </h3>
                      <span className="text-[11px] font-semibold text-muted-foreground">
                        {categoryPages.length} Pages
                      </span>
                    </div>
                    <div className="mt-4 grid gap-2.5">
                      {categoryPages.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="group rounded-2xl border border-border bg-background px-4 py-3 transition-colors hover:border-primary/40 hover:bg-secondary/60"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="block text-xs font-bold text-foreground group-hover:text-primary">
                              {item.eyebrow}: {(item.h1Title.split("|")[0] ?? "").trim()}
                            </span>
                            {item.isPriorityPillar && (
                              <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-primary">
                                Priority #{item.priorityRank}
                              </span>
                            )}
                          </div>
                          <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
                            {item.quickSummary}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direct XML & Robots Technical Links Box */}
          <div className="mt-12 rounded-3xl border border-border bg-secondary/30 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Technical Crawler Standards
              </h3>
              <p className="text-xs text-muted-foreground">
                Raw XML sitemap and search engine crawler directives for automated indexing.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold text-primary">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 hover:bg-secondary transition-colors"
              >
                sitemap.xml <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 hover:bg-secondary transition-colors"
              >
                robots.txt <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-12 rounded-3xl bg-brand p-8 text-primary-foreground flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <h3 className="text-xl font-extrabold">
                Ready to transform your software infrastructure?
              </h3>
              <p className="text-xs opacity-90 leading-relaxed">
                Connect directly with Srinithin Somasundaram and the Yesp Corporation engineering
                team.
              </p>
            </div>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-xs font-bold text-foreground transition-transform hover:-translate-y-0.5 shrink-0 shadow-elevated"
            >
              Book a Call <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
