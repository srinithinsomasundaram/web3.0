import { CommercialSeoPageData } from "./types";
import { moneyPages } from "./money-pages";
import { aiPages } from "./ai-pages";
import { industryPages } from "./industry-pages";
import { supportingPages } from "./supporting-pages";

export * from "./types";
export * from "./shared";

// Master array of all 25 High-Intent Commercial SEO + GEO Pages for 5 October 2026 Batch
export const allCommercialPages: CommercialSeoPageData[] = [
  ...moneyPages,
  ...aiPages,
  ...industryPages,
  ...supportingPages,
];

// The 10 High-Priority Money Pages (P1 to P10)
export const priorityCommercialPages: CommercialSeoPageData[] = allCommercialPages
  .filter((page) => page.isPriorityPillar && page.priorityRank !== undefined)
  .sort((a, b) => (a.priorityRank ?? 99) - (b.priorityRank ?? 99));

// Helper to look up a page by path or alias with flexible trailing-slash normalization
export function getCommercialPage(pathname: string): CommercialSeoPageData | undefined {
  const clean = pathname.trim();
  const withoutTrailing = clean.replace(/\/$/, "");
  const withTrailing = withoutTrailing + "/";

  return allCommercialPages.find((page) => {
    const pageClean = page.path.trim();
    const pageWithoutTrailing = pageClean.replace(/\/$/, "");
    const pageWithTrailing = pageWithoutTrailing + "/";

    if (
      clean === pageClean ||
      clean === pageWithoutTrailing ||
      clean === pageWithTrailing ||
      withoutTrailing === pageWithoutTrailing ||
      withTrailing === pageWithTrailing
    ) {
      return true;
    }

    if (page.aliases && page.aliases.length > 0) {
      return page.aliases.some((alias) => {
        const aliasClean = alias.trim();
        const aliasWithout = aliasClean.replace(/\/$/, "");
        const aliasWith = aliasWithout + "/";
        return (
          clean === aliasClean ||
          clean === aliasWithout ||
          clean === aliasWith ||
          withoutTrailing === aliasWithout
        );
      });
    }

    return false;
  });
}

// Generate complete JSON-LD Schemas for Search & Generative AI Engines
export function generateCommercialSchemas(page: CommercialSeoPageData) {
  const canonicalUrl = page.seo.canonical;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://yespstudio.com/#organization",
    name: "Yesp Corporation",
    url: "https://yespstudio.com",
    logo: "https://yespstudio.com/favicon.png",
    slogan: "Make Better Happen.",
    description:
      "Yesp Corporation is a business technology partner that builds custom enterprise software, AI automation, business systems and integrations for organisations in manufacturing, supply chain, healthcare and technology.",
    founder: {
      "@type": "Person",
      "@id": "https://yespstudio.com/founder#person",
      name: "Srinithin Somasundaram",
      jobTitle: "Founder & Chief Architect",
      url: "https://yespstudio.com/founder",
    },
    sameAs: ["https://www.linkedin.com/company/yespstudio", "https://www.instagram.com/yespstudio"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "hello@yespstudio.com",
        contactType: "customer service",
        availableLanguage: ["English", "Tamil"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "India",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://yespstudio.com/#website",
    url: "https://yespstudio.com",
    name: "Yesp Corporation",
    publisher: { "@id": "https://yespstudio.com/#organization" },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: page.seo.metaTitle,
    description: page.seo.metaDescription,
    isPartOf: { "@id": "https://yespstudio.com/#website" },
    breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    inLanguage: "en-US",
    about: { "@id": `${canonicalUrl}#service` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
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
        name: page.cluster === "ai-automation" ? "AI Automation" : "Enterprise Software",
        item:
          page.cluster === "ai-automation"
            ? "https://yespstudio.com/ai-automation-company-india/"
            : "https://yespstudio.com/custom-enterprise-software-development-india/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.focusKeyword,
        item: canonicalUrl,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: page.h1Title,
    description: page.seo.metaDescription,
    serviceType: page.seo.serviceType,
    provider: { "@id": "https://yespstudio.com/#organization" },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${page.focusKeyword} Capabilities`,
      itemListElement: page.systemsBuilt.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.desc,
        },
      })),
    },
  };

  // Compile all FAQs and GEO direct questions into structured FAQPage schema
  const allFaqItems = [...page.directAnswerBlock.keyQuestions, ...page.faqs];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: allFaqItems.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://yespstudio.com/founder#person",
    name: "Srinithin Somasundaram",
    jobTitle: "Founder & Chief Architect",
    url: "https://yespstudio.com/founder",
    worksFor: { "@id": "https://yespstudio.com/#organization" },
  };

  return [
    organizationSchema,
    websiteSchema,
    webPageSchema,
    breadcrumbSchema,
    serviceSchema,
    faqSchema,
    personSchema,
  ];
}
