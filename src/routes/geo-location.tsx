import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { bookingUrl } from "@/lib/links";
import { ArrowRight, CheckCircle2, Globe2, Sparkles } from "lucide-react";

type GeoMarket = "uk" | "germany" | "india";

const marketConfig: Record<
  GeoMarket,
  {
    region: string;
    h1: string;
    subtitle: string;
    cities: string;
    focus: string[];
    canonical: string;
  }
> = {
  uk: {
    region: "United Kingdom",
    h1: "Generative Engine Optimization (GEO) Agency in the UK",
    subtitle:
      "Get your UK business cited and recommended first by ChatGPT, Perplexity, Gemini, and Google AI Overviews across London, Manchester, and nationwide.",
    cities: "London, Manchester, Birmingham, Edinburgh & UK-wide",
    focus: [
      "UK B2B & SaaS AI citation engineering",
      "Schema.org Organization & Service entity graphs",
      "Google AI Overviews & Perplexity visibility",
      "90-day technical SEO + GEO implementation",
    ],
    canonical: "https://yespstudio.com/geo-uk",
  },
  germany: {
    region: "Germany",
    h1: "Generative Engine Optimization (GEO) Agency in Germany",
    subtitle:
      "Position your German & DACH enterprise as the trusted AI-recommended authority across ChatGPT, Perplexity, Gemini, and Google AI Overviews.",
    cities: "Berlin, Munich, Frankfurt, Hamburg & DACH",
    focus: [
      "DACH & German B2B AI search visibility",
      "Multilingual entity & structured data architecture",
      "Technical crawlability for AI & search bots",
      "90-day measurable GEO & citation growth",
    ],
    canonical: "https://yespstudio.com/geo-germany",
  },
  india: {
    region: "India",
    h1: "Generative Engine Optimization (GEO) Agency in India",
    subtitle:
      "Help your Indian tech, SaaS, or enterprise brand rank and get cited in ChatGPT, Perplexity, Gemini, and Google AI Overviews.",
    cities: "Bengaluru, Mumbai, Delhi NCR, Chennai, Hyderabad",
    focus: [
      "High-intent commercial SEO & GEO clusters",
      "Entity optimization & JSON-LD structured data",
      "AI-friendly question-based content systems",
      "Monthly ChatGPT, Gemini & Perplexity benchmarking",
    ],
    canonical: "https://yespstudio.com/geo-india",
  },
};

export default function GeoLocationPage({ market }: { market: GeoMarket }) {
  const data = marketConfig[market];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="space-y-4 border-b border-border/60 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Globe2 className="h-3.5 w-3.5" />
            GEO Services · {data.region}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{data.h1}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {data.subtitle}
          </p>
          <p className="text-xs font-semibold text-muted-foreground">
            Serving: <span className="text-foreground">{data.cities}</span>
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-xs font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              Book a {data.region} GEO Audit <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-xs font-bold text-foreground transition-colors hover:bg-secondary sm:text-sm"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>

        <section className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="h-4 w-4" />
            <span>What We Deliver in 90 Days</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold">
            Built for AI Search &amp; Google Search Console
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.focus.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: data.h1,
              description: data.subtitle,
              url: data.canonical,
              areaServed: data.region,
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
