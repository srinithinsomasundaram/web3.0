export type SearchIntent =
  | "Commercial"
  | "BOFU"
  | "High value"
  | "Industry"
  | "Local + Commercial"
  | "Local"
  | "GEO + Commercial"
  | "Commercial + GEO"
  | "Solution"
  | "Yesp One"
  | "Comparison";

export type PageCategory = "money" | "ai" | "industry" | "supporting";

export type ClusterType =
  | "enterprise-software"
  | "ai-automation"
  | "erp-integrations"
  | "manufacturing-logistics"
  | "yesp-one-operations";

export interface DirectAnswerItem {
  q: string;
  a: string;
}

export interface ProblemSolvedItem {
  title: string;
  desc: string;
  impact: string;
}

export interface SystemBuiltItem {
  title: string;
  desc: string;
  capabilities: string[];
}

export interface FeatureSection {
  title: string;
  description: string;
  points: string[];
}

export interface IndustryUseCase {
  title: string;
  points: string[];
}

export interface ComparisonRow {
  feature: string;
  customApproach: string;
  genericSaas: string;
}

export interface MethodologyStep {
  step: string;
  name: "Discover" | "Design" | "Build" | "Integrate" | "Scale";
  desc: string;
}

export interface SecurityPoint {
  title: string;
  desc: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface CaseStudyItem {
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface CommercialSeoPageData {
  id: number;
  path: string;
  aliases?: string[];
  focusKeyword: string;
  searchIntent: SearchIntent;
  category: PageCategory;
  cluster: ClusterType;
  priorityRank?: number; // 1 to 10 for P1 - P10
  isPriorityPillar: boolean;
  eyebrow: string;
  h1Title: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    canonical: string;
    serviceType: string;
  };
  openingHook: string;
  quickSummary: string;
  directAnswerBlock: {
    whatYespDoes: string;
    keyQuestions: DirectAnswerItem[];
  };
  problemsSolved: ProblemSolvedItem[];
  systemsBuilt: SystemBuiltItem[];
  erpCrmIntegration: FeatureSection;
  workflowAutomation: FeatureSection;
  aiAgentIntegration: FeatureSection;
  industryUseCases: {
    manufacturing: IndustryUseCase;
    supplyChainLogistics: IndustryUseCase;
  };
  customVsSaasComparison: ComparisonRow[];
  methodologySteps: MethodologyStep[];
  securityAndArchitecture: SecurityPoint[];
  faqs: FAQItem[];
  caseStudy: CaseStudyItem;
  cta: {
    headline: string;
    description: string;
    buttonText: string;
    subtext: string;
  };
  relatedPaths: string[];
}
