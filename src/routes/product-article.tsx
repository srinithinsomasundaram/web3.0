import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { productArticles } from "@/lib/product-articles";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";

export default function ProductArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = productArticles.find((a) => a.slug === slug);

  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} | Yesp Corporation`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", article.metaDescription);
    }
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen bg-background text-foreground font-sans">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="text-3xl font-bold">Article Not Found</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            The requested article could not be found.
          </p>
          <Link
            to="/sitelinks"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-xs font-bold text-primary-foreground"
          >
            Browse All Pages
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const related = productArticles
    .filter((a) => a.product === article.product && a.slug !== article.slug)
    .slice(0, 4);

  const canonicalUrl = `https://yespstudio.com/articles/${article.slug}`;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span>/</span>
          <Link to="/sitelinks" className="hover:text-foreground">
            Articles
          </Link>
          <span>/</span>
          <span className="truncate text-foreground font-medium">{article.productName}</span>
        </nav>

        <header className="space-y-4 border-b border-border/60 pb-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3 w-3" />
              {article.category}
            </span>
            <span className="text-muted-foreground">{article.publishedDate}</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">{article.readTime}</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            {article.metaDescription}
          </p>

          <div className="pt-1">
            <a
              href={article.productUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Visit {article.productName} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </header>

        {/* Direct Answer Box (GEO Optimized) */}
        <section className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Quick Summary</p>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-foreground">
            {article.directAnswer}
          </p>
        </section>

        {/* Article Sections */}
        <article className="mt-10 space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{sec.heading}</h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="mt-3 space-y-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        {/* FAQs */}
        {article.faqs.length > 0 && (
          <section className="mt-12 border-t border-border/60 pt-8">
            <h2 className="text-xl font-bold sm:text-2xl">Frequently Asked Questions</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {article.faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-foreground">{faq.q}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-12 border-t border-border/60 pt-8">
            <h2 className="text-lg font-bold">More on {article.productName}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/articles/${item.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary">
                    {item.title}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
        </div>

        {/* Structured Data: Article + FAQPage + BreadcrumbList */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Article",
                headline: article.title,
                description: article.metaDescription,
                datePublished: article.publishedDate,
                mainEntityOfPage: canonicalUrl,
                author: {
                  "@type": "Organization",
                  name: "Yesp Corporation",
                  url: "https://yespstudio.com",
                },
                publisher: {
                  "@type": "Organization",
                  name: "Yesp Corporation",
                  url: "https://yespstudio.com",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: article.faqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: f.a,
                  },
                })),
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://yespstudio.com/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: article.productName,
                    item: canonicalUrl,
                  },
                ],
              },
            ]),
          }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
