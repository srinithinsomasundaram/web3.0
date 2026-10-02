export type SapCategory =
  | "core"
  | "s4hana"
  | "btp-integration"
  | "ams"
  | "advisory"
  | "industry"
  | "procurement"
  | "finance"
  | "sales"
  | "location";

export interface GeoAnswerItem {
  question: string;
  directAnswer: string;
  technicalDetails?: string;
}

export interface ChallengeItem {
  title: string;
  symptom: string;
  businessImpact: string;
  yespSolution: string;
}

export interface CapabilityItem {
  name: string;
  sapModule: string;
  description: string;
  keyFeatures: string[];
}

export interface DeliverableItem {
  phase: string;
  title: string;
  deliverable: string;
  timeline: string;
}

export interface WorkflowOptimizationStep {
  stepNumber: string;
  stage: string;
  currentBottleneck: string;
  optimizedWorkflow: string;
}

export interface IntegrationConnection {
  category: string;
  systems: string[];
  protocol: string;
  useCase: string;
}

export interface FaqItem {
  q: string;
  a: string;
  geoCitation?: string;
}

export interface SiloLink {
  title: string;
  path: string;
  role: "pillar" | "child" | "sibling" | "related";
  description: string;
}

export interface SapPageData {
  id: number;
  path: string; // canonical URL with trailing slash e.g. "/sap-consulting-india/"
  aliases?: string[]; // e.g. ["/sap-consulting-india", "/sap-consulting", "/sap-consulting/"]
  category: SapCategory;
  isPriorityPillar: boolean; // One of the 10 pages to push hardest
  priorityRank?: number; // 1 to 10 for top priority pages
  primaryKeyword: string;
  searchIntent: "🔥 Very High" | "🔥 High" | "High";

  // Hero Section
  eyebrow: string;
  h1Title: string;
  openingHook: string;
  quickSummary: string;
  serviceBadge: string;
  geoContext: string; // e.g. "Serving Enterprises Across India & Globally" or "Serving Bengaluru & Karnataka"

  // GEO Optimization (Direct AI Engine Extractable Block)
  geoAnswerBlock: {
    heading: string;
    items: GeoAnswerItem[];
  };

  // Section 1: In-depth Service Overview
  overview: {
    h2: string;
    content: string[];
    highlightQuote?: string;
  };

  // Section 2: Challenges We Solve
  challenges: {
    h2: string;
    subtitle: string;
    items: ChallengeItem[];
  };

  // Section 3: SAP Capabilities & Architecture
  capabilities: {
    h2: string;
    subtitle: string;
    architectureNotes: string[];
    modules: CapabilityItem[];
  };

  // Section 4: Implementation & Consulting Deliverables
  deliverables: {
    h2: string;
    subtitle: string;
    items: DeliverableItem[];
  };

  // Section 5: Specific Deep-Dive Workflow / Silo Optimization
  workflowOptimization: {
    h2: string;
    subtitle: string;
    description: string;
    steps: WorkflowOptimizationStep[];
  };

  // Section 6: Ecosystem & Third-Party Integrations
  integrations: {
    h2: string;
    subtitle: string;
    connections: IntegrationConnection[];
  };

  // Section 7: Target Buyer Roles & Industries
  audience: {
    h2: string;
    targetRoles: string[];
    companyProfiles: string[];
    keyOutcomes: string[];
  };

  // Section 8: Implementation Framework (4-step agile)
  implementationApproach: {
    h2: string;
    steps: {
      number: string;
      title: string;
      description: string;
      output: string;
    }[];
  };

  // Section 9: Why Choose Yesp vs Legacy Consultancies
  whyYesp: {
    h2: string;
    differentiators: {
      title: string;
      yespWay: string;
      traditionalWay: string;
    }[];
  };

  // Section 10: Topic Authority & Silo Links
  siloLinks: {
    h2: string;
    siloName: string;
    links: SiloLink[];
  };

  // Section 11: FAQs
  faqs: {
    h2: string;
    items: FaqItem[];
  };

  // Section 12: Lead Magnet & CTAs
  cta: {
    leadMagnetTitle: string;
    leadMagnetSubtitle: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    emailPrefillSubject: string;
    emailPrefillBody: string;
  };

  // Meta & SEO Schema
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    canonical: string;
    serviceType: string;
    localBusinessDetails?: {
      city: string;
      state: string;
      country: string;
      isRemoteServiceArea: boolean;
      serviceDescription: string;
    };
  };
}
