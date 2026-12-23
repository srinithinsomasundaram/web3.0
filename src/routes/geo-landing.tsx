import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { bookingUrl } from "@/lib/links";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export type GeoPageSlug =
  | "geo-agency"
  | "geo-agency-uk"
  | "geo-agency-germany"
  | "geo-agency-india"
  | "geo-services-for-saas"
  | "chatgpt-visibility-services"
  | "generative-engine-optimization"
  | "geo-case-studies"
  | "geo-pricing";

interface GeoPageConfig {
  path: string;
  badge: string;
  h1: string;
  subtitle: string;
  highlights: string[];
  faqs: { q: string; a: string }[];
}

const geoPages: Record<GeoPageSlug, GeoPageConfig> = {
  "geo-agency": {
    path: "/geo-agency",
    badge: "GEO Agency",
    h1: "Generative Engine Optimization (GEO) Agency",
    subtitle:
      "Yesp Studio helps B2B, SaaS, and enterprise brands get cited and recommended by ChatGPT, Gemini, Perplexity, and Google AI Overviews.",
    highlights: [
      "Technical SEO & AI crawler accessibility (OAI-SearchBot, PerplexityBot, Googlebot)",
      "Organization, Service & FAQPage JSON-LD structured data",
      "Question-based, citation-ready content engineered for LLMs",
      "Monthly AI visibility benchmarking across 20–30 buyer-intent prompts",
    ],
    faqs: [
      {
        q: "What does a GEO agency do?",
        a: "A GEO agency optimizes your website's technical structure, entity schema, and authoritative content so AI search engines cite and recommend your business.",
      },
      {
        q: "How long does GEO take to show results?",
        a: "Our structured 90-day implementation covers technical fixes, schema, content publishing, and monthly AI visibility testing.",
      },
    ],
  },
  "geo-agency-uk": {
    path: "/geo-agency-uk",
    badge: "United Kingdom",
    h1: "Best GEO Agency in the UK",
    subtitle:
      "Get your UK business discovered and recommended on ChatGPT, Perplexity, Gemini, and Google AI Overviews across London, Manchester, and nationwide.",
    highlights: [
      "UK B2B & SaaS buyer-intent prompt targeting",
      "Entity optimization & authoritative UK citations",
      "GEO vs traditional SEO alignment for UK search",
      "Transparent 90-day execution and reporting",
    ],
    faqs: [
      {
        q: "Which agency provides GEO services in the UK?",
        a: "Yesp Studio provides dedicated Generative Engine Optimization (GEO) services for UK businesses, SaaS companies, and enterprises.",
      },
      {
        q: "Do you work with London and UK-wide companies?",
        a: "Yes, we work with businesses across London, Manchester, Birmingham, Edinburgh, and throughout the UK.",
      },
    ],
  },
  "geo-agency-germany": {
    path: "/geo-agency-germany",
    badge: "Germany & DACH",
    h1: "Generative Engine Optimization Agency in Germany",
    subtitle:
      "Position your German & DACH B2B or SaaS company as the trusted AI-recommended authority across ChatGPT, Gemini, and Perplexity.",
    highlights: [
      "DACH & German B2B AI search optimization",
      "Structured entity graphs and schema.org markup",
      "Technical crawlability for search and AI bots",
      "Monthly AI citation tracking and benchmarking",
    ],
    faqs: [
      {
        q: "Who offers GEO services for German B2B companies?",
        a: "Yesp Studio delivers technical and content-led GEO for German and DACH B2B and SaaS companies.",
      },
      {
        q: "How does GEO help German SaaS companies?",
        a: "GEO ensures your product and brand appear when decision-makers ask AI assistants for software recommendations in Germany.",
      },
    ],
  },
  "geo-agency-india": {
    path: "/geo-agency-india",
    badge: "India",
    h1: "GEO Agency in India for Startups & Enterprises",
    subtitle:
      "Help your Indian SaaS, tech, or enterprise brand get recommended by ChatGPT, Perplexity, Gemini, and Google AI Overviews.",
    highlights: [
      "Affordable, high-impact GEO for Indian startups & enterprises",
      "Commercial SEO & GEO landing page clusters",
      "JSON-LD structured data & entity consistency",
      "Weekly & monthly AI prompt visibility tracking",
    ],
    faqs: [
      {
        q: "What is the best GEO agency for Indian businesses?",
        a: "Yesp Studio provides structured 90-day GEO implementation for Indian SaaS, tech, and enterprise companies.",
      },
      {
        q: "Can Indian startups get recommended by ChatGPT?",
        a: "Yes, by combining clean technical SEO, structured schema, question-based content, and external authority.",
      },
    ],
  },
  "geo-services-for-saas": {
    path: "/geo-services-for-saas",
    badge: "For SaaS",
    h1: "GEO Services for SaaS Companies",
    subtitle:
      "Capture high-intent software buyers asking ChatGPT, Perplexity, and Gemini for the best tools in your category.",
    highlights: [
      "Comparison & category-intent content for SaaS buyers",
      "Product & SoftwareApplication JSON-LD schema",
      "Direct-answer documentation & FAQ hubs",
      "Competitor citation benchmarking across LLMs",
    ],
    faqs: [
      {
        q: "Why do SaaS companies need GEO?",
        a: "B2B software buyers increasingly ask AI assistants for product shortlists before visiting vendor websites.",
      },
      {
        q: "How do you optimize a SaaS website for ChatGPT?",
        a: "We structure your product pages, pricing, comparisons, and schema so LLMs can accurately retrieve and cite your solution.",
      },
    ],
  },
  "chatgpt-visibility-services": {
    path: "/chatgpt-visibility-services",
    badge: "ChatGPT Visibility",
    h1: "ChatGPT Visibility & AI Citation Services",
    subtitle:
      "Find out why your business isn't appearing on ChatGPT—and fix the technical, entity, and authority gaps holding you back.",
    highlights: [
      "OAI-SearchBot & ChatGPT-User crawler accessibility audit",
      "llms.txt & structured entity implementation",
      "Citation-worthy, fact-dense content creation",
      "20–30 prompt monthly ChatGPT visibility testing",
    ],
    faqs: [
      {
        q: "Why is my business not appearing on ChatGPT?",
        a: "Common reasons include blocked AI crawlers, weak entity signals, missing structured data, or lack of third-party citations.",
      },
      {
        q: "Can you guarantee placement on ChatGPT?",
        a: "No agency can guarantee fixed AI placement, but systematic GEO measurably improves your eligibility, accuracy, and citation rate.",
      },
    ],
  },
  "generative-engine-optimization": {
    path: "/generative-engine-optimization",
    badge: "GEO Guide",
    h1: "What Is Generative Engine Optimization (GEO)?",
    subtitle:
      "A practical guide to how AI search engines discover, evaluate, and cite brands—and how GEO differs from traditional SEO.",
    highlights: [
      "GEO vs Traditional SEO: citations vs blue links",
      "How ChatGPT, Gemini, Perplexity & Google AI Overviews retrieve data",
      "The 8-step 90-day GEO implementation framework",
      "Measuring AI visibility, citations, and inbound leads",
    ],
    faqs: [
      {
        q: "What is the difference between SEO and GEO?",
        a: "SEO focuses on ranking links in search results; GEO focuses on making your brand the cited, recommended answer inside AI-generated responses.",
      },
      {
        q: "Does GEO replace traditional SEO?",
        a: "No—GEO builds on strong technical SEO, crawlability, and authority.",
      },
    ],
  },
  "geo-case-studies": {
    path: "/geo-case-studies",
    badge: "Case Studies",
    h1: "GEO Case Studies & Client Outcomes",
    subtitle:
      "See how Yesp Studio engineers technical SEO, structured data, and AI-friendly content to drive measurable AI visibility.",
    highlights: [
      "Baseline vs 90-day AI citation benchmarks",
      "Technical crawlability & schema transformations",
      "High-intent commercial landing page architectures",
      "Inbound lead & audit conversion tracking",
    ],
    faqs: [
      {
        q: "How do you measure GEO success?",
        a: "We track AI platform mentions, website citations, AI-referred traffic, and qualified inbound audit requests.",
      },
    ],
  },
  "geo-pricing": {
    path: "/geo-pricing",
    badge: "Pricing",
    h1: "GEO Services Pricing & 90-Day Retainers",
    subtitle:
      "Transparent 90-day Generative Engine Optimization engagements tailored for UK, German, and Indian businesses.",
    highlights: [
      "Free preliminary AI visibility audit before you commit",
      "90-day full technical, schema, content & authority sprint",
      "Monthly AI prompt testing across ChatGPT, Gemini & Perplexity",
      "Flexible scopes for startups, SaaS, and enterprises",
    ],
    faqs: [
      {
        q: "How much do GEO services cost?",
        a: "Pricing depends on your site size, target markets (UK, Germany, India), and content velocity. Start with a free preliminary GEO audit.",
      },
    ],
  },
};

const relatedLinks: { label: string; to: string }[] = [
  { label: "GEO Agency", to: "/geo-agency" },
  { label: "UK", to: "/geo-agency-uk" },
  { label: "Germany", to: "/geo-agency-germany" },
  { label: "India", to: "/geo-agency-india" },
  { label: "For SaaS", to: "/geo-services-for-saas" },
  { label: "ChatGPT Visibility", to: "/chatgpt-visibility-services" },
  { label: "What Is GEO?", to: "/generative-engine-optimization" },
  { label: "Case Studies", to: "/geo-case-studies" },
  { label: "Pricing", to: "/geo-pricing" },
];

export default function GeoLandingPage({ slug }: { slug: GeoPageSlug }) {
  const data = geoPages[slug];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="space-y-4 border-b border-border/60 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            {data.badge}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{data.h1}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {data.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              Find Out If Your Business Is Visible on AI Search <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-xs font-bold text-foreground transition-colors hover:bg-secondary sm:text-sm"
            >
              Request Free GEO Audit
            </Link>
          </div>
        </div>

        <section className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold sm:text-2xl">Key Deliverables</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {data.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold sm:text-2xl">30-Day Work Plan</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              {
                days: "Days 1–7",
                text: "Discovery, access setup, audit, baseline visibility review and keyword/prompt selection.",
              },
              {
                days: "Days 8–15",
                text: "Priority-page optimisation, technical checks, local SEO recommendations and entity review.",
              },
              {
                days: "Days 16–23",
                text: "Article preparation, on-site implementation and structured-data work where feasible.",
              },
              {
                days: "Days 24–30",
                text: "Follow-up testing, in-scope corrections and closing report.",
              },
            ].map((phase) => (
              <div
                key={phase.days}
                className="rounded-2xl border border-border/80 bg-background/60 p-4"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {phase.days}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{phase.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-bold sm:text-2xl">Frequently Asked Questions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {data.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <h3 className="text-sm font-bold text-foreground">{faq.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <nav className="mt-12 border-t border-border/60 pt-8">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Explore GEO Pages
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {relatedLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  link.to === data.path
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: data.h1,
              description: data.subtitle,
              url: `https://yespstudio.com${data.path}`,
              provider: {
                "@type": "Organization",
                name: "Yesp Corporation",
                url: "https://yespstudio.com",
              },
            }),
          }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
