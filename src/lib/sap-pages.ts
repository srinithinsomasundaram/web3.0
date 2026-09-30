import { SapPageData } from "./sap-data/types";
import { corePages } from "./sap-data/core-pages";
import { coreMigrationPages } from "./sap-data/core-migration-pages";
import { procurementPages } from "./sap-data/procurement-pages";
import { procurementAutomationPages } from "./sap-data/procurement-automation-pages";
import { financeSalesPages } from "./sap-data/finance-sales-pages";
import { financeSalesAutomationPages } from "./sap-data/finance-sales-automation-pages";
import { btpIntegrationPages } from "./sap-data/btp-integration-pages";
import { btpExtensionPages } from "./sap-data/btp-extension-pages";
import { portalPages } from "./sap-data/portal-pages";
import { industryPages } from "./sap-data/industry-pages";
import { locationPages } from "./sap-data/location-pages";
import { industryGeoPages } from "./sap-data/industry-geo-pages";

export * from "./sap-data/types";

// The complete 50-page India-first SEO + GEO architecture for YESP's SAP practice
export const allSapPages: SapPageData[] = [
  ...corePages,
  ...coreMigrationPages,
  ...procurementPages,
  ...procurementAutomationPages,
  ...financeSalesPages,
  ...financeSalesAutomationPages,
  ...btpIntegrationPages,
  ...btpExtensionPages,
  ...portalPages,
  ...industryPages,
  ...locationPages,
  ...industryGeoPages,
];

// The 10 priority pages to push hardest (commercial buyer intent)
export const prioritySapPages = allSapPages
  .filter((p) => p.isPriorityPillar && p.priorityRank !== undefined)
  .sort((a, b) => (a.priorityRank || 99) - (b.priorityRank || 99));

// Lookup helper with flexible trailing-slash and alias normalization
export function getSapPage(pathname: string): SapPageData | undefined {
  const clean = pathname.trim();
  const withoutTrailing = clean.replace(/\/$/, "");
  const withTrailing = withoutTrailing + "/";

  return allSapPages.find((page) => {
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

// Generate the complete suite of JSON-LD schemas required by search & AI engines
export function generateSapSchemas(page: SapPageData) {
  const canonicalUrl = page.seo.canonical;
  const isCoimbatore = page.id === 24;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://yespstudio.com/#organization",
    name: "Yesp Corporation",
    url: "https://yespstudio.com",
    logo: "https://yespstudio.com/favicon.png",
    slogan: "Make Better Happen.",
    founder: {
      "@type": "Person",
      "@id": "https://yespstudio.com/founder#person",
      name: "Srinithin Somasundaram",
      jobTitle: "Founder & Chief Architect",
      url: "https://yespstudio.com/founder",
    },
    sameAs: [
      "https://www.linkedin.com/company/yespstudio",
      "https://www.instagram.com/yespstudio",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "hello@yespstudio.com",
        contactType: "customer service",
        availableLanguage: ["English", "Tamil"],
      },
    ],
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
        name: "SAP Consulting",
        item: "https://yespstudio.com/sap-consulting-india/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.eyebrow,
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
      name: page.h1Title,
      itemListElement: page.deliverables.items.map((item, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        name: item.title,
        description: item.deliverable,
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: page.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${canonicalUrl}#article`,
    headline: page.seo.metaTitle,
    description: page.seo.metaDescription,
    author: {
      "@type": "Person",
      name: "Srinithin Somasundaram",
      jobTitle: "Founder & Chief Architect",
      url: "https://yespstudio.com/founder",
    },
    publisher: { "@id": "https://yespstudio.com/#organization" },
    mainEntityOfPage: canonicalUrl,
    inLanguage: "en-US",
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://yespstudio.com/founder#person",
    name: "Srinithin Somasundaram",
    jobTitle: "Founder & Chief Architect",
    worksFor: { "@id": "https://yespstudio.com/#organization" },
    url: "https://yespstudio.com/founder",
    sameAs: ["https://www.linkedin.com/company/yespstudio"],
  };

  const schemas: any[] = [
    organizationSchema,
    websiteSchema,
    webPageSchema,
    breadcrumbSchema,
    serviceSchema,
    faqSchema,
    articleSchema,
    personSchema,
  ];

  // Accurate LocalBusiness representation (Never fake addresses in cities where there is no physical office)
  if (isCoimbatore) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": "https://yespstudio.com/#localbusiness-coimbatore",
      name: "Yesp Corporation - Headquarters",
      url: "https://yespstudio.com",
      description: "Headquartered in Tamil Nadu, delivering SAP consulting, S/4HANA implementation, and BTP integration services.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "11.0168",
        longitude: "76.9558",
      },
      telephone: "+91-9000000000",
      priceRange: "$$$$",
    });
  } else if (page.seo.localBusinessDetails) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${canonicalUrl}#service-area`,
      name: `Yesp Corporation - ${page.seo.localBusinessDetails.city} Service Area`,
      provider: { "@id": "https://yespstudio.com/#organization" },
      description: page.seo.localBusinessDetails.serviceDescription,
      areaServed: {
        "@type": "AdministrativeArea",
        name: `${page.seo.localBusinessDetails.city}, ${page.seo.localBusinessDetails.state}, ${page.seo.localBusinessDetails.country}`,
      },
    });
  }

  return schemas;
}
