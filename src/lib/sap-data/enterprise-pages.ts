import { SapCategory, SapPageData } from "./types";

type PageIntent = "BOFU vendor selection" | "Problem intent" | "Solution research" | "Enterprise RFP";

interface EnterprisePageSeed {
  id: number;
  path: string;
  category: SapCategory;
  priorityRank?: number;
  primaryKeyword: string;
  intent: PageIntent;
  title: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  openingHook: string;
  summary: string;
  focus: string;
  deliverables: string[];
  technologies: string[];
  scenarios: string[];
  industries: string[];
  geoQuestions: string[];
  cta: string;
}

const baseRoles = [
  "CIOs and CTOs planning SAP modernization",
  "ERP and SAP program leaders evaluating vendors",
  "Finance, procurement, supply chain and operations heads",
  "Enterprise architecture and integration teams",
];

const baseOutcomes = [
  "Clear SAP roadmap and implementation scope",
  "Lower integration and support risk",
  "Cleaner core ERP architecture",
  "Faster decision making across SAP-connected processes",
];

const baseApproach = [
  {
    number: "01",
    title: "Assess",
    description:
      "Review the current SAP landscape, integrations, custom code, business processes, risks and stakeholder priorities.",
    output: "Assessment summary, opportunity map and recommended engagement path.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Define the target architecture, deployment model, data approach, integration pattern and governance model.",
    output: "Solution blueprint, delivery plan, roles, timeline and technical assumptions.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Execute configuration, development, integration, testing, migration and user validation in controlled workstreams.",
    output: "Working SAP release, tested integrations, documentation and business sign-off.",
  },
  {
    number: "04",
    title: "Operate",
    description:
      "Support go-live, stabilize operations, monitor issues, tune performance and plan the next improvement backlog.",
    output: "Hypercare, AMS handover and continuous improvement backlog.",
  },
];

const serviceLinks = [
  {
    title: "SAP S/4HANA Consulting India",
    path: "/sap-s4hana-consulting-india/",
    role: "pillar" as const,
    description: "Plan S/4HANA transformation, migration and implementation programs.",
  },
  {
    title: "SAP BTP Consulting India",
    path: "/sap-btp-consulting-india/",
    role: "pillar" as const,
    description: "Build clean-core extensions, integrations and SAP-connected apps.",
  },
  {
    title: "SAP AMS Support India",
    path: "/sap-ams-support-india/",
    role: "pillar" as const,
    description: "Stabilize and improve SAP operations after go-live.",
  },
  {
    title: "SAP Manufacturing Consulting India",
    path: "/sap-manufacturing-consulting-india/",
    role: "related" as const,
    description: "Apply SAP architecture to plant, production, inventory and quality processes.",
  },
];

function keywordList(seed: EnterprisePageSeed) {
  return [
    seed.primaryKeyword,
    "SAP consulting services India",
    "SAP implementation company India",
    "SAP S/4HANA consulting India",
    "SAP BTP consulting India",
    "SAP AMS support India",
    "SAP transformation consulting India",
    "Yesp SAP consulting",
  ].join(", ");
}

function getCtaText(seed: EnterprisePageSeed) {
  if (seed.path.includes("ecc-to-s4hana")) {
    return {
      primary: "Assess Your ECC Migration",
      secondary: "Discuss Your Migration Roadmap",
    };
  }

  if (seed.path.includes("s4hana") || seed.category === "s4hana") {
    return {
      primary: "Plan Your S/4HANA Transformation",
      secondary: "Request a Migration Assessment",
    };
  }

  if (
    seed.path.includes("btp") ||
    seed.path.includes("integration") ||
    seed.path.includes("cpi") ||
    seed.path.includes("api") ||
    seed.category === "btp-integration"
  ) {
    return {
      primary: "Discuss Your SAP Integration Requirement",
      secondary: "Request a BTP Architecture Review",
    };
  }

  if (seed.path.includes("ams") || seed.path.includes("managed-services") || seed.category === "ams") {
    return {
      primary: "Discuss Your SAP Support Needs",
      secondary: "Request an AMS Assessment",
    };
  }

  if (seed.path.includes("rise-with-sap")) {
    return {
      primary: "Evaluate Your RISE with SAP Strategy",
      secondary: "Talk to an SAP Consultant",
    };
  }

  if (seed.category === "industry") {
    return {
      primary: seed.path.includes("manufacturing")
        ? "Discuss Your SAP Manufacturing Requirement"
        : "Discuss Your SAP Industry Requirement",
      secondary: "Request a Solution Assessment",
    };
  }

  if (seed.path.includes("cost")) {
    return {
      primary: "Request a Project Estimate",
      secondary: "Discuss Scope & Timeline",
    };
  }

  return {
    primary: "Discuss Your SAP Requirement",
    secondary: "Request an SAP Assessment",
  };
}

function buildPage(seed: EnterprisePageSeed): SapPageData {
  const canonicalPath = seed.path.endsWith("/") ? seed.path : `${seed.path}/`;
  const pathWithoutSlash = canonicalPath.replace(/\/$/, "");
  const isPriority = Boolean(seed.priorityRank);
  const focusLower = seed.focus.toLowerCase();
  const ctaText = getCtaText(seed);

  return {
    id: seed.id,
    path: canonicalPath,
    aliases: [pathWithoutSlash],
    category: seed.category,
    isPriorityPillar: isPriority,
    ...(seed.priorityRank !== undefined ? { priorityRank: seed.priorityRank } : {}),
    primaryKeyword: seed.primaryKeyword,
    searchIntent: seed.intent === "Solution research" ? "High" : seed.intent === "Problem intent" ? "🔥 High" : "🔥 Very High",
    eyebrow: seed.eyebrow,
    h1Title: seed.h1,
    openingHook: seed.openingHook,
    quickSummary: seed.summary,
    serviceBadge: isPriority ? `Money Page #${seed.priorityRank}` : "Enterprise SAP Cluster Page",
    geoContext: "Serving enterprise and mid-market SAP teams across India",
    geoAnswerBlock: {
      heading: `Direct answers for ${seed.primaryKeyword}`,
      items: seed.geoQuestions.map((question, index) => ({
        question,
        directAnswer:
          index === 0
            ? `Yesp helps Indian enterprises with ${focusLower} through SAP roadmap, architecture, implementation, integration and support workstreams. Engagements are scoped around current landscape, business processes, integrations, data, security, testing and go-live risk.`
            : `${seed.h1} depends on business scope, current SAP version, modules, integrations, data volume, custom code and change management readiness. Yesp starts with assessment and blueprinting before implementation commitments are made.`,
        technicalDetails:
          "Typical architecture may include SAP S/4HANA, SAP BTP, Integration Suite, Fiori/UI5, ABAP Cloud, APIs, identity controls, testing automation and post-go-live monitoring.",
      })),
    },
    overview: {
      h2: `${seed.focus} for enterprise SAP landscapes`,
      content: [
        `This page is built for buyers evaluating ${seed.primaryKeyword}. Yesp positions SAP as the operational core, with enterprise engineering, AI-ready workflows, integrations and clean-core extensions around it.`,
        `The engagement focuses on practical procurement information: scope, deliverables, methodology, architecture implications, integration needs, governance, testing, change management and support after go-live.`,
        `Yesp avoids unsupported partnership or certification claims. The page presents Yesp as an SAP consulting company that can help enterprises plan, implement, integrate and operate SAP environments across India.`,
      ],
      highlightQuote:
        "Yesp helps enterprises modernise SAP landscapes through S/4HANA transformation, BTP integration, application support and enterprise engineering.",
    },
    challenges: {
      h2: `Problems this ${seed.intent.toLowerCase()} page answers`,
      subtitle: "Buyer questions are translated into implementation scope, risks and decision criteria.",
      items: [
        {
          title: "Unclear SAP roadmap",
          symptom:
            "Stakeholders know SAP needs modernization, but the migration path, business case and deployment model are still unclear.",
          businessImpact:
            "Budget approvals slow down, transformation risk increases and teams continue investing in short-term fixes.",
          yespSolution:
            "Yesp runs a structured assessment to define target architecture, priority workstreams, risks, dependencies and a practical delivery roadmap.",
        },
        {
          title: "Complex custom code and integrations",
          symptom:
            "Legacy enhancements, reports, workflows and point-to-point integrations make every SAP change difficult.",
          businessImpact:
            "Upgrades become expensive, support tickets increase and clean-core adoption becomes harder.",
          yespSolution:
            "Yesp identifies what should remain standard, what should move to BTP, and what should be rebuilt as API-led or side-by-side extensions.",
        },
        {
          title: "Weak procurement-ready information",
          symptom:
            "Vendors provide generic claims instead of deliverables, methodology, team model and measurable scope.",
          businessImpact:
            "RFP comparison becomes difficult and internal sponsors cannot defend vendor selection.",
          yespSolution:
            "Yesp structures pages and proposals around scope, deliverables, engagement model, timelines, architecture and support expectations.",
        },
        {
          title: "Post-go-live operational risk",
          symptom:
            "Implementation teams focus on go-live, but stabilization, AMS, user adoption and performance tuning are underplanned.",
          businessImpact:
            "Business disruption shifts from project phase to operations.",
          yespSolution:
            "Yesp includes hypercare, AMS handover, incident processes, enhancement governance and monitoring in the engagement design.",
        },
      ],
    },
    capabilities: {
      h2: `What Yesp delivers for ${seed.focus}`,
      subtitle: "Four service pillars: S/4HANA transformation, BTP and integration, AMS, and advisory.",
      architectureNotes: [
        "Clean-core first architecture with side-by-side extensions where appropriate",
        "SAP Activate-informed planning, testing, migration and cutover governance",
        "API-led integration for SAP and non-SAP applications",
        "Security, roles, auditability and support operations considered from blueprint stage",
      ],
      modules: seed.technologies.slice(0, 4).map((technology) => ({
        name: technology,
        sapModule: technology,
        description: `${technology} is evaluated in the context of ${seed.focus}, business process fit, integration requirements and long-term SAP operations.`,
        keyFeatures: [
          "Scope and architecture review",
          "Configuration or development planning",
          "Testing and governance controls",
          "Support and optimization path",
        ],
      })),
    },
    deliverables: {
      h2: "Typical deliverables",
      subtitle: "Commercial SAP pages should show what the buyer receives, not only what the vendor claims.",
      items: seed.deliverables.slice(0, 4).map((deliverable, index) => ({
        phase: `Workstream ${index + 1}`,
        title: deliverable,
        deliverable: `${deliverable} for ${seed.focus}, including scope assumptions, dependencies, owners and acceptance criteria.`,
        timeline: index === 0 ? "1-2 weeks" : index === 1 ? "2-6 weeks" : index === 2 ? "4-12 weeks" : "Ongoing",
      })),
    },
    workflowOptimization: {
      h2: `${seed.focus} workflow and decision path`,
      subtitle: "From current-state uncertainty to governed delivery.",
      description:
        "Yesp maps the business workflow, SAP objects, data handoffs, approvals, integrations and operational ownership before recommending implementation or support scope.",
      steps: [
        {
          stepNumber: "01",
          stage: "Current state",
          currentBottleneck: "Fragmented process knowledge, spreadsheets, manual approvals and undocumented integrations.",
          optimizedWorkflow: "Documented SAP landscape, business process map, integration inventory and risk register.",
        },
        {
          stepNumber: "02",
          stage: "Target design",
          currentBottleneck: "Teams debate Greenfield, Brownfield, BTP or AMS scope without decision criteria.",
          optimizedWorkflow: "Target architecture, best-fit delivery path, governance model and prioritized backlog.",
        },
        {
          stepNumber: "03",
          stage: "Execution",
          currentBottleneck: "Configuration, development and testing move in silos.",
          optimizedWorkflow: "Integrated delivery sprints across SAP functional, technical, integration and business teams.",
        },
        {
          stepNumber: "04",
          stage: "Operate",
          currentBottleneck: "Go-live issues flow into unstructured support channels.",
          optimizedWorkflow: "Hypercare, AMS queue, SLA model, enhancement process and performance monitoring.",
        },
      ],
    },
    integrations: {
      h2: "SAP and enterprise system integration",
      subtitle: "Commercial SAP programs rarely succeed in isolation from surrounding systems.",
      connections: [
        {
          category: "SAP core",
          systems: ["SAP S/4HANA", "SAP ECC", "SAP Fiori", "SAP Basis"],
          protocol: "SAP standard APIs",
          useCase: "Core ERP process execution, user experience, security and operations.",
        },
        {
          category: "SAP BTP",
          systems: ["Integration Suite", "SAP Build", "ABAP Cloud", "CAP/RAP"],
          protocol: "OData, REST, events",
          useCase: "Clean-core extensions, workflow automation, APIs and integration orchestration.",
        },
        {
          category: "Enterprise applications",
          systems: ["CRM", "MES", "WMS", "eCommerce", "Banking", "Analytics"],
          protocol: "API and middleware",
          useCase: "Connect SAP with business-critical non-SAP platforms and data flows.",
        },
        {
          category: "Governance",
          systems: ["Identity", "Monitoring", "Ticketing", "Document systems"],
          protocol: "SSO, logs, webhooks",
          useCase: "Control access, monitor incidents, manage documentation and support operations.",
        },
      ],
    },
    audience: {
      h2: `Who should evaluate ${seed.h1}`,
      targetRoles: baseRoles,
      companyProfiles: seed.industries,
      keyOutcomes: baseOutcomes,
    },
    implementationApproach: {
      h2: "Yesp delivery approach",
      steps: baseApproach,
    },
    whyYesp: {
      h2: "Why Yesp for enterprise SAP work",
      differentiators: [
        {
          title: "SAP at the core, engineering around it",
          yespWay:
            "Yesp combines SAP consulting with enterprise software, workflow automation, dashboards, APIs and AI-ready engineering.",
          traditionalWay:
            "Traditional engagements may stop at SAP configuration without solving surrounding workflow and integration friction.",
        },
        {
          title: "Procurement-ready specificity",
          yespWay:
            "Pages and proposals focus on scope, deliverables, timelines, architecture, assumptions and governance.",
          traditionalWay:
            "Generic capability brochures often leave buyers without enough detail for RFP comparison.",
        },
        {
          title: "Clean-core orientation",
          yespWay:
            "Yesp prefers standard SAP where possible and side-by-side extensions when business differentiation is required.",
          traditionalWay:
            "Heavy core customization can increase upgrade, support and migration risk.",
        },
        {
          title: "Assessment before commitment",
          yespWay:
            "Yesp starts with assessment for complex migrations, implementations, integrations and support transitions.",
          traditionalWay:
            "Fixed-scope commitments made too early can hide risk until delivery has already begun.",
        },
      ],
    },
    siloLinks: {
      h2: "Related SAP service pages",
      siloName: "Enterprise SAP authority hub",
      links: serviceLinks.filter((link) => link.path !== canonicalPath).slice(0, 4),
    },
    faqs: {
      h2: `FAQs about ${seed.primaryKeyword}`,
      items: [
        {
          q: seed.geoQuestions[0] ?? `What does ${seed.h1} include?`,
          a: `Yesp supports ${focusLower} through assessment, architecture, implementation planning, integration, testing, go-live and support workstreams for enterprises in India.`,
        },
        {
          q: "What should buyers prepare before talking to Yesp?",
          a: "Useful inputs include current SAP version, modules, user count, custom code footprint, integrations, hosting model, pain points, target timeline and any existing RFP or assessment documents.",
        },
        {
          q: "Does Yesp claim to be an official SAP Partner?",
          a: "This page positions Yesp as an SAP consulting company. It does not claim official SAP partner status unless that status is separately verified and published by Yesp.",
        },
        {
          q: "Can Yesp provide a fixed SAP project cost from this page?",
          a: "Complex SAP work should be scoped before pricing. Yesp can provide a cost framework and then prepare a scoped estimate after landscape, modules, integrations, data and timeline are reviewed.",
        },
      ],
    },
    cta: {
      leadMagnetTitle: seed.cta,
      leadMagnetSubtitle:
        "Share your SAP landscape, modules, integrations, users, target timeline and primary challenge. Yesp will review the requirement and respond with a practical next step.",
      primaryCtaText: ctaText.primary,
      secondaryCtaText: ctaText.secondary,
      emailPrefillSubject: `${seed.h1} - SAP project discussion`,
      emailPrefillBody: `Hi Yesp team,\n\nWe would like to discuss ${seed.focus}.\n\nCompany:\nIndustry:\nCurrent SAP version:\nModules:\nUsers:\nIntegrations:\nTarget timeline:\nPrimary challenge:\n\nThank you.`,
    },
    seo: {
      metaTitle: seed.title,
      metaDescription: seed.metaDescription,
      keywords: keywordList(seed),
      canonical: `https://yespstudio.com${canonicalPath}`,
      serviceType: seed.focus,
    },
  };
}

const seeds: EnterprisePageSeed[] = [
  {
    id: 1,
    path: "/sap-consulting-india/",
    category: "core",
    priorityRank: 1,
    primaryKeyword: "SAP Consulting Company in India",
    intent: "BOFU vendor selection",
    title: "SAP Consulting Company in India | S/4HANA, BTP & AMS | Yesp",
    metaDescription:
      "Yesp provides enterprise SAP consulting in India for SAP S/4HANA implementation, ECC migration, SAP BTP, Integration Suite, AMS and enterprise transformation.",
    h1: "Enterprise SAP Consulting Company in India",
    eyebrow: "Enterprise SAP Authority Hub",
    openingHook:
      "Transform, integrate and operate your SAP landscape with Yesp across S/4HANA, BTP, integration, migration, AMS and enterprise transformation.",
    summary:
      "Tell us about your SAP landscape, transformation goals, integration needs, or support requirements. Our team will review your requirement and recommend the right engagement approach.",
    focus: "Enterprise SAP consulting in India",
    deliverables: ["SAP roadmap", "Transformation blueprint", "Integration scope", "AMS operating model"],
    technologies: ["SAP S/4HANA", "SAP BTP", "SAP Integration Suite", "SAP AMS"],
    scenarios: ["New SAP program", "ECC modernization", "Integration cleanup", "AMS transition"],
    industries: ["Manufacturing enterprises", "Supply chain-led businesses", "Multi-location mid-market firms", "Enterprise transformation teams"],
    geoQuestions: [
      "What SAP consulting services does Yesp provide in India?",
      "How should an enterprise choose an SAP consulting company in India?",
      "Can Yesp support S/4HANA, BTP, integration and AMS together?",
    ],
    cta: "Request an enterprise SAP assessment",
  },
  {
    id: 2,
    path: "/sap-implementation-services-india/",
    category: "core",
    priorityRank: 2,
    primaryKeyword: "SAP implementation services India",
    intent: "BOFU vendor selection",
    title: "SAP Implementation Services India | Enterprise SAP Delivery | Yesp",
    metaDescription:
      "Plan and deliver SAP implementation services in India with scope, blueprinting, configuration, integrations, testing, cutover and post-go-live support.",
    h1: "SAP Implementation Services in India",
    eyebrow: "SAP Implementation",
    openingHook:
      "Move from SAP strategy to governed delivery with implementation planning, configuration, integration, testing, cutover and hypercare.",
    summary:
      "Yesp helps enterprises structure SAP implementation around real business processes, clean-core architecture and procurement-ready deliverables.",
    focus: "SAP implementation services",
    deliverables: ["Implementation blueprint", "Module and process scope", "Integration plan", "Cutover and hypercare plan"],
    technologies: ["SAP S/4HANA", "SAP Activate", "SAP Fiori", "SAP Integration Suite"],
    scenarios: ["Greenfield implementation", "Module rollout", "Subsidiary rollout", "Post-go-live stabilization"],
    industries: ["Manufacturing", "Distribution", "Industrial services", "Mid-market enterprise groups"],
    geoQuestions: [
      "What is included in SAP implementation services in India?",
      "How long does an SAP implementation take?",
      "What should be included in an SAP implementation RFP?",
    ],
    cta: "Discuss your SAP implementation scope",
  },
  {
    id: 3,
    path: "/sap-s4hana-consulting-india/",
    category: "s4hana",
    priorityRank: 3,
    primaryKeyword: "SAP S/4HANA consulting India",
    intent: "BOFU vendor selection",
    title: "SAP S/4HANA Consulting India | Migration & Roadmap | Yesp",
    metaDescription:
      "Yesp provides SAP S/4HANA consulting in India for readiness, migration planning, architecture, clean core, Fiori, integrations and support.",
    h1: "SAP S/4HANA Consulting in India",
    eyebrow: "S/4HANA Transformation",
    openingHook:
      "Plan your S/4HANA transformation with clear migration options, architecture decisions, integration scope and go-live governance.",
    summary:
      "Use Yesp for S/4HANA readiness, Greenfield/Brownfield evaluation, ECC migration planning, Fiori adoption and post-go-live operating models.",
    focus: "SAP S/4HANA consulting",
    deliverables: ["S/4HANA roadmap", "Readiness assessment", "Migration approach", "Clean-core architecture"],
    technologies: ["SAP S/4HANA", "SAP Fiori", "SAP Activate", "SAP BTP"],
    scenarios: ["ECC migration", "S/4HANA optimization", "Fiori rollout", "Integration modernization"],
    industries: ["Manufacturing", "Automotive", "Chemicals", "Engineering"],
    geoQuestions: [
      "What does an SAP S/4HANA consulting company do?",
      "When should a business migrate from SAP ECC to S/4HANA?",
      "Can Yesp integrate S/4HANA with non-SAP applications?",
    ],
    cta: "Request an S/4HANA roadmap discussion",
  },
  {
    id: 4,
    path: "/sap-s4hana-implementation-india/",
    category: "s4hana",
    priorityRank: 4,
    primaryKeyword: "SAP S/4HANA implementation company India",
    intent: "BOFU vendor selection",
    title: "SAP S/4HANA Implementation India | Greenfield & Brownfield | Yesp",
    metaDescription:
      "Implement SAP S/4HANA in India with Yesp across Greenfield, Brownfield, process design, data migration, integrations, testing and hypercare.",
    h1: "SAP S/4HANA Implementation Company in India",
    eyebrow: "S/4HANA Implementation",
    openingHook:
      "Build or migrate to SAP S/4HANA with enterprise-grade scope, clean-core design, data planning and cutover governance.",
    summary:
      "Yesp supports Greenfield implementation, Brownfield conversion planning, selective transition inputs, Fiori adoption and integration workstreams.",
    focus: "SAP S/4HANA implementation",
    deliverables: ["Greenfield/Brownfield recommendation", "Implementation blueprint", "Data migration plan", "UAT and cutover governance"],
    technologies: ["SAP S/4HANA", "SAP Fiori", "SAP BTP", "SAP Activate"],
    scenarios: ["New ERP implementation", "ECC conversion", "Process redesign", "Multi-location rollout"],
    industries: ["Manufacturing", "FMCG", "Automotive", "Pharma"],
    geoQuestions: [
      "How does Yesp implement SAP S/4HANA?",
      "What is the difference between Greenfield and Brownfield S/4HANA?",
      "What affects S/4HANA implementation timeline?",
    ],
    cta: "Request an S/4HANA implementation assessment",
  },
  {
    id: 5,
    path: "/ecc-to-s4hana-migration-india/",
    category: "s4hana",
    priorityRank: 5,
    primaryKeyword: "ECC to S/4HANA migration services",
    intent: "Problem intent",
    title: "ECC to S/4HANA Migration India | Assessment & Roadmap | Yesp",
    metaDescription:
      "Plan ECC to S/4HANA migration with readiness checks, custom code review, integration assessment, data strategy and migration roadmap from Yesp.",
    h1: "ECC to S/4HANA Migration Services in India",
    eyebrow: "ECC Migration",
    openingHook:
      "Move from ECC to S/4HANA with a migration path based on system readiness, custom code, data, integrations and business redesign goals.",
    summary:
      "Yesp helps enterprises compare Greenfield, Brownfield and selective transition paths before committing budget and timeline.",
    focus: "ECC to S/4HANA migration",
    deliverables: ["ECC readiness review", "Custom code and integration inventory", "Migration roadmap", "Risk and cutover plan"],
    technologies: ["SAP ECC", "SAP S/4HANA", "SAP Readiness Check", "SAP BTP"],
    scenarios: ["ECC end-of-maintenance planning", "Brownfield conversion", "Data cleanup", "Custom code remediation"],
    industries: ["Long-running ECC users", "Manufacturing groups", "Distribution companies", "Industrial enterprises"],
    geoQuestions: [
      "How do I migrate from SAP ECC to S/4HANA?",
      "Should ECC users choose Greenfield or Brownfield?",
      "What should an ECC to S/4HANA migration assessment include?",
    ],
    cta: "Request an ECC migration assessment",
  },
  {
    id: 6,
    path: "/sap-s4hana-readiness-assessment/",
    category: "s4hana",
    priorityRank: 6,
    primaryKeyword: "S/4HANA readiness assessment",
    intent: "Enterprise RFP",
    title: "SAP S/4HANA Readiness Assessment | Yesp",
    metaDescription:
      "Request an SAP S/4HANA readiness assessment covering current SAP version, modules, custom code, integrations, users, hosting and migration risk.",
    h1: "SAP S/4HANA Readiness Assessment",
    eyebrow: "Assessment Lead Magnet",
    openingHook:
      "Assess whether your SAP landscape is ready for S/4HANA before committing to migration budget, timeline or vendor selection.",
    summary:
      "Yesp reviews current SAP version, ECC modules, hosting, custom code, integrations, data volume, users and target migration date.",
    focus: "SAP S/4HANA readiness assessment",
    deliverables: ["Landscape intake", "Risk register", "Migration option review", "Executive recommendation"],
    technologies: ["SAP ECC", "SAP S/4HANA", "Custom code analysis", "Integration inventory"],
    scenarios: ["Pre-RFP assessment", "Budget planning", "Migration path selection", "Board-level roadmap"],
    industries: ["ECC-heavy enterprises", "Manufacturing", "Supply chain", "Finance-led transformation teams"],
    geoQuestions: [
      "What is included in an S/4HANA readiness assessment?",
      "When should an enterprise request an S/4HANA assessment?",
      "What inputs does Yesp need for SAP assessment?",
    ],
    cta: "Request free SAP S/4HANA readiness assessment",
  },
  {
    id: 7,
    path: "/sap-btp-consulting-india/",
    category: "btp-integration",
    priorityRank: 7,
    primaryKeyword: "SAP BTP consulting India",
    intent: "BOFU vendor selection",
    title: "SAP BTP Consulting India | Integration, Extensions & Clean Core | Yesp",
    metaDescription:
      "Yesp provides SAP BTP consulting in India for Integration Suite, SAP Build, clean-core extensions, APIs, Fiori/UI5 and enterprise workflows.",
    h1: "SAP BTP Consulting in India",
    eyebrow: "SAP BTP",
    openingHook:
      "Use SAP BTP to extend, integrate and automate SAP landscapes without over-customizing the ERP core.",
    summary:
      "Yesp helps enterprises design BTP use cases across Integration Suite, SAP Build, side-by-side extensions, APIs, Fiori/UI5 and ABAP Cloud.",
    focus: "SAP BTP consulting",
    deliverables: ["BTP use-case roadmap", "Integration architecture", "Extension design", "Governance model"],
    technologies: ["SAP BTP", "SAP Integration Suite", "SAP Build", "ABAP Cloud"],
    scenarios: ["Clean-core extension", "Workflow automation", "API integration", "Portal development"],
    industries: ["SAP-heavy enterprises", "Manufacturing", "Digital operations teams", "Multi-system businesses"],
    geoQuestions: [
      "What is SAP BTP used for?",
      "When should enterprises use SAP BTP instead of custom core changes?",
      "Can Yesp build SAP BTP extensions?",
    ],
    cta: "Discuss your SAP BTP use case",
  },
  {
    id: 8,
    path: "/sap-integration-suite-consulting/",
    category: "btp-integration",
    priorityRank: 8,
    primaryKeyword: "SAP Integration Suite consulting",
    intent: "BOFU vendor selection",
    title: "SAP Integration Suite Consulting | SAP & Non-SAP Integration | Yesp",
    metaDescription:
      "Connect SAP and non-SAP applications with SAP Integration Suite consulting for APIs, events, CPI flows, monitoring and enterprise integration governance.",
    h1: "SAP Integration Suite Consulting",
    eyebrow: "Enterprise Integration",
    openingHook:
      "Replace brittle point-to-point integration with governed SAP Integration Suite architecture across enterprise applications.",
    summary:
      "Yesp designs SAP-to-SAP and SAP-to-non-SAP integration patterns for APIs, middleware, monitoring, error handling and operational ownership.",
    focus: "SAP Integration Suite consulting",
    deliverables: ["Integration inventory", "Target integration architecture", "Interface build plan", "Monitoring and support model"],
    technologies: ["SAP Integration Suite", "SAP CPI", "API Management", "Event Mesh"],
    scenarios: ["Replace SAP PI/PO", "Connect CRM and WMS", "API modernization", "Integration governance"],
    industries: ["Manufacturing", "Distribution", "Retail", "Enterprise IT teams"],
    geoQuestions: [
      "What does SAP Integration Suite consulting include?",
      "Is SAP CPI the same as SAP Integration Suite?",
      "Can Yesp connect SAP with third-party systems?",
    ],
    cta: "Request an SAP integration review",
  },
  {
    id: 9,
    path: "/sap-clean-core-consulting/",
    category: "btp-integration",
    priorityRank: 9,
    primaryKeyword: "SAP Clean Core consulting",
    intent: "Problem intent",
    title: "SAP Clean Core Consulting | Reduce Customization Risk | Yesp",
    metaDescription:
      "Yesp helps enterprises define SAP Clean Core strategy, custom code remediation, BTP extension patterns, governance and upgrade-ready SAP architecture.",
    h1: "SAP Clean Core Consulting",
    eyebrow: "Clean Core",
    openingHook:
      "Reduce SAP upgrade friction by separating true business differentiation from avoidable core customization.",
    summary:
      "Yesp helps teams review custom code, integrations, workflows and extensions to decide what stays standard, what moves to BTP and what should be retired.",
    focus: "SAP Clean Core consulting",
    deliverables: ["Custom code review", "Extension strategy", "Governance model", "Upgrade risk roadmap"],
    technologies: ["SAP S/4HANA", "SAP BTP", "ABAP Cloud", "SAP Build"],
    scenarios: ["S/4HANA migration preparation", "Upgrade friction", "Custom code remediation", "BTP adoption"],
    industries: ["ECC-heavy enterprises", "S/4HANA users", "Regulated industries", "Complex operational teams"],
    geoQuestions: [
      "What is SAP Clean Core?",
      "How can enterprises reduce SAP custom code risk?",
      "When should SAP extensions move to BTP?",
    ],
    cta: "Request a clean-core review",
  },
  {
    id: 10,
    path: "/sap-ams-support-india/",
    category: "ams",
    priorityRank: 10,
    primaryKeyword: "SAP AMS support India",
    intent: "BOFU vendor selection",
    title: "SAP AMS Support India | L1 L2 L3 Application Management | Yesp",
    metaDescription:
      "Yesp provides SAP AMS support in India across L1/L2/L3 support, incidents, enhancements, Basis coordination, performance optimization and release support.",
    h1: "SAP AMS Support in India",
    eyebrow: "SAP Application Management",
    openingHook:
      "Operate and improve SAP after go-live with structured incidents, enhancements, release support and performance optimization.",
    summary:
      "Yesp supports enterprises that need responsive SAP application management, clear queues, functional and technical triage and continuous improvement.",
    focus: "SAP AMS support",
    deliverables: ["AMS operating model", "Incident queue design", "Enhancement governance", "Monthly improvement backlog"],
    technologies: ["SAP S/4HANA", "SAP ECC", "SAP Basis", "SAP Fiori"],
    scenarios: ["Post-go-live support", "Support transition", "Ticket backlog cleanup", "Performance stabilization"],
    industries: ["Manufacturing", "Distribution", "Services", "Multi-location enterprises"],
    geoQuestions: [
      "What is included in SAP AMS?",
      "What is L1 L2 L3 SAP support?",
      "How can Yesp reduce SAP support friction?",
    ],
    cta: "Discuss your SAP AMS requirement",
  },
  {
    id: 11,
    path: "/sap-managed-services-india/",
    category: "ams",
    priorityRank: 11,
    primaryKeyword: "SAP managed services India",
    intent: "BOFU vendor selection",
    title: "SAP Managed Services India | Operate, Support & Improve SAP | Yesp",
    metaDescription:
      "SAP managed services in India for incident support, enhancements, release planning, monitoring, Basis coordination and continuous SAP improvement.",
    h1: "SAP Managed Services in India",
    eyebrow: "SAP Managed Services",
    openingHook:
      "Move from reactive SAP ticket handling to a managed operating model with clear ownership, SLAs and improvement governance.",
    summary:
      "Yesp structures SAP managed services around service queues, functional support, technical support, monitoring, enhancements and management reporting.",
    focus: "SAP managed services",
    deliverables: ["Service catalog", "SLA model", "Support governance", "Monthly reporting"],
    technologies: ["SAP S/4HANA", "SAP ECC", "SAP Solution Manager", "SAP Basis"],
    scenarios: ["Internal support overload", "Vendor transition", "Release management", "Continuous improvement"],
    industries: ["Mid-market enterprises", "Manufacturing", "Distribution", "Shared services"],
    geoQuestions: [
      "What are SAP managed services?",
      "How are SAP managed services different from AMS?",
      "What should an SAP managed services SLA include?",
    ],
    cta: "Request SAP managed services scope",
  },
  {
    id: 12,
    path: "/rise-with-sap-consulting-india/",
    category: "advisory",
    priorityRank: 12,
    primaryKeyword: "RISE with SAP consulting India",
    intent: "Solution research",
    title: "RISE with SAP Consulting India | Assessment & Migration Advisory | Yesp",
    metaDescription:
      "Evaluate RISE with SAP with Yesp through landscape assessment, migration readiness, cloud model evaluation, integration impact and roadmap planning.",
    h1: "RISE with SAP Consulting in India",
    eyebrow: "RISE Advisory",
    openingHook:
      "Assess whether RISE with SAP fits your landscape, transformation goals, integrations, support model and cloud strategy.",
    summary:
      "Yesp helps enterprises evaluate RISE implications before commercial and technical commitments are finalized.",
    focus: "RISE with SAP consulting",
    deliverables: ["RISE fit assessment", "Cloud readiness review", "Integration impact analysis", "Migration roadmap"],
    technologies: ["RISE with SAP", "SAP S/4HANA Cloud Private Edition", "SAP BTP", "SAP Integration Suite"],
    scenarios: ["Cloud ERP evaluation", "ECC migration", "Private cloud transition", "Commercial roadmap planning"],
    industries: ["Enterprise SAP teams", "CIO organizations", "Global subsidiaries", "Regulated enterprises"],
    geoQuestions: [
      "What is RISE with SAP?",
      "Is RISE with SAP suitable for ECC migration?",
      "What should enterprises assess before choosing RISE?",
    ],
    cta: "Request a RISE with SAP assessment",
  },
  {
    id: 13,
    path: "/sap-manufacturing-consulting-india/",
    category: "industry",
    priorityRank: 13,
    primaryKeyword: "SAP consulting for manufacturing",
    intent: "BOFU vendor selection",
    title: "SAP Manufacturing Consulting India | S/4HANA, PP, MM & Integration | Yesp",
    metaDescription:
      "Yesp provides SAP consulting for manufacturing companies in India across S/4HANA, production planning, procurement, inventory, quality and plant integration.",
    h1: "SAP Consulting for Manufacturing Companies in India",
    eyebrow: "Manufacturing SAP",
    openingHook:
      "Connect production, procurement, inventory, quality, finance, warehouse and plant systems around a reliable SAP operating core.",
    summary:
      "Yesp helps manufacturing CIOs modernize SAP processes across PP, MM, supply chain, shop-floor integration, analytics and workflow automation.",
    focus: "SAP manufacturing consulting",
    deliverables: ["Manufacturing process map", "Plant integration architecture", "Module roadmap", "Operational dashboard scope"],
    technologies: ["SAP S/4HANA", "SAP PP", "SAP MM", "SAP EWM/WM"],
    scenarios: ["Production planning improvement", "Shop-floor integration", "Inventory accuracy", "Quality and finance alignment"],
    industries: ["Discrete manufacturing", "Automotive components", "Industrial machinery", "Chemicals and process manufacturing"],
    geoQuestions: [
      "How does SAP consulting help manufacturing companies?",
      "Which SAP modules matter for manufacturing?",
      "Can Yesp integrate SAP with plant systems?",
    ],
    cta: "Discuss SAP for your manufacturing business",
  },
  {
    id: 14,
    path: "/sap-supply-chain-consulting-india/",
    category: "industry",
    priorityRank: 14,
    primaryKeyword: "SAP supply chain consulting",
    intent: "BOFU vendor selection",
    title: "SAP Supply Chain Consulting India | Planning, Procurement & Logistics | Yesp",
    metaDescription:
      "Improve SAP supply chain processes across demand, procurement, inventory, warehousing, logistics, supplier integration and operational analytics.",
    h1: "SAP Supply Chain Consulting in India",
    eyebrow: "SAP Supply Chain",
    openingHook:
      "Improve supply chain visibility and execution across procurement, inventory, warehouse, logistics, planning and supplier handoffs.",
    summary:
      "Yesp supports SAP supply chain transformation by connecting SAP processes with operational systems, dashboards and workflow automation.",
    focus: "SAP supply chain consulting",
    deliverables: ["Supply chain process assessment", "Integration roadmap", "Inventory and warehouse improvement scope", "Analytics backlog"],
    technologies: ["SAP MM", "SAP PP", "SAP EWM/WM", "SAP Integration Suite"],
    scenarios: ["Supplier integration", "Inventory control", "Warehouse visibility", "Production and logistics alignment"],
    industries: ["Manufacturing", "FMCG", "Distribution", "Automotive suppliers"],
    geoQuestions: [
      "What does SAP supply chain consulting include?",
      "How can SAP improve supply chain visibility?",
      "Can Yesp connect SAP with warehouse and logistics systems?",
    ],
    cta: "Request a supply chain SAP review",
  },
  {
    id: 15,
    path: "/sap-integration-consulting-india/",
    category: "btp-integration",
    priorityRank: 15,
    primaryKeyword: "SAP integration consulting India",
    intent: "BOFU vendor selection",
    title: "SAP Integration Consulting India | APIs, BTP & Third-Party Systems | Yesp",
    metaDescription:
      "Yesp provides SAP integration consulting in India for APIs, third-party systems, SAP BTP, Integration Suite, middleware and enterprise workflows.",
    h1: "SAP Integration Consulting in India",
    eyebrow: "SAP Integration",
    openingHook:
      "Connect SAP with enterprise applications, portals, analytics, warehouses, CRMs, banks and custom systems using governed integration architecture.",
    summary:
      "Yesp helps SAP teams replace manual handoffs and fragile interfaces with secure, monitored and scalable SAP integration patterns.",
    focus: "SAP integration consulting",
    deliverables: ["Integration assessment", "API and middleware design", "Interface build plan", "Monitoring and support model"],
    technologies: ["SAP BTP", "SAP Integration Suite", "OData APIs", "REST APIs"],
    scenarios: ["Third-party integration", "API modernization", "Portal integration", "Legacy interface cleanup"],
    industries: ["Enterprise IT", "Manufacturing", "Distribution", "Digital commerce teams"],
    geoQuestions: [
      "What does SAP integration consulting include?",
      "Can Yesp integrate SAP with non-SAP systems?",
      "Which integration approach is best for SAP and third-party systems?",
    ],
    cta: "Request an SAP integration assessment",
  },
  {
    id: 16,
    path: "/sap-btp-implementation-services/",
    category: "btp-integration",
    primaryKeyword: "SAP BTP implementation",
    intent: "BOFU vendor selection",
    title: "SAP BTP Implementation Services | Extensions, APIs & Workflows | Yesp",
    metaDescription:
      "Implement SAP BTP for clean-core extensions, SAP Build workflows, Integration Suite, APIs, portals and enterprise automation with Yesp.",
    h1: "SAP BTP Implementation Services",
    eyebrow: "BTP Implementation",
    openingHook:
      "Turn SAP BTP strategy into working extensions, workflows, integrations and enterprise applications.",
    summary:
      "Yesp implements BTP use cases with clear scope, architecture, security, testing and support handover.",
    focus: "SAP BTP implementation",
    deliverables: ["BTP solution blueprint", "Extension backlog", "Integration build", "Security and support handover"],
    technologies: ["SAP BTP", "SAP Build", "Integration Suite", "CAP/RAP"],
    scenarios: ["Workflow automation", "Portal build", "API layer", "Clean-core extension"],
    industries: ["SAP S/4HANA users", "ECC migration teams", "Enterprise application teams", "Manufacturing operations"],
    geoQuestions: [
      "What is included in SAP BTP implementation?",
      "How should SAP BTP projects be scoped?",
      "Can Yesp build BTP workflows and extensions?",
    ],
    cta: "Scope your SAP BTP implementation",
  },
  {
    id: 17,
    path: "/sap-cpi-consulting-india/",
    category: "btp-integration",
    primaryKeyword: "SAP CPI consulting services",
    intent: "BOFU vendor selection",
    title: "SAP CPI Consulting India | Cloud Integration Services | Yesp",
    metaDescription:
      "SAP CPI consulting services for cloud integration flows, APIs, monitoring, SAP-to-SAP and SAP-to-third-party integrations.",
    h1: "SAP CPI Consulting Services in India",
    eyebrow: "SAP CPI",
    openingHook:
      "Design, build and support SAP Cloud Integration flows for reliable enterprise data movement.",
    summary:
      "Yesp helps teams modernize integration flows using SAP CPI as part of SAP Integration Suite.",
    focus: "SAP CPI consulting",
    deliverables: ["CPI flow assessment", "Integration design", "Error handling model", "Monitoring setup"],
    technologies: ["SAP CPI", "SAP Integration Suite", "OData", "REST/SOAP"],
    scenarios: ["PI/PO replacement", "Cloud integration", "Third-party connectors", "Interface monitoring"],
    industries: ["Enterprise IT", "Manufacturing", "Retail", "Distribution"],
    geoQuestions: [
      "What is SAP CPI used for?",
      "How is SAP CPI related to Integration Suite?",
      "Can Yesp support existing CPI flows?",
    ],
    cta: "Request SAP CPI integration review",
  },
  {
    id: 18,
    path: "/sap-api-integration-services/",
    category: "btp-integration",
    primaryKeyword: "SAP API integration",
    intent: "Problem intent",
    title: "SAP API Integration Services | OData, REST & Enterprise APIs | Yesp",
    metaDescription:
      "Build secure SAP API integrations using OData, REST, API gateways, middleware and monitoring for SAP and non-SAP business systems.",
    h1: "SAP API Integration Services",
    eyebrow: "SAP APIs",
    openingHook:
      "Expose SAP processes safely to portals, mobile apps, CRMs, analytics platforms, warehouses and business workflows.",
    summary:
      "Yesp designs API-led SAP integration with attention to security, data ownership, performance, monitoring and operational support.",
    focus: "SAP API integration",
    deliverables: ["API inventory", "Target API design", "Security model", "API monitoring plan"],
    technologies: ["OData", "REST APIs", "SAP API Management", "SAP BTP"],
    scenarios: ["Portal integration", "Mobile app integration", "CRM sync", "Analytics data feed"],
    industries: ["Digital commerce", "Manufacturing", "Distribution", "Enterprise platforms"],
    geoQuestions: [
      "How do SAP API integrations work?",
      "What is the safest way to expose SAP data through APIs?",
      "Can Yesp build SAP APIs for custom apps?",
    ],
    cta: "Discuss your SAP API requirement",
  },
  {
    id: 19,
    path: "/sap-fiori-development-services/",
    category: "btp-integration",
    primaryKeyword: "SAP Fiori development company",
    intent: "BOFU vendor selection",
    title: "SAP Fiori Development Services | Enterprise UX & Apps | Yesp",
    metaDescription:
      "SAP Fiori development services for enterprise apps, approval workflows, dashboards, role-based UX and clean-core SAP extensions.",
    h1: "SAP Fiori Development Services",
    eyebrow: "Fiori UX",
    openingHook:
      "Improve SAP usability with role-based Fiori apps, approval flows, dashboards and task-focused user experiences.",
    summary:
      "Yesp designs Fiori experiences around real workflows, not generic screens, to improve user adoption and operational speed.",
    focus: "SAP Fiori development",
    deliverables: ["UX workflow map", "Fiori app design", "Backend service plan", "Testing and rollout plan"],
    technologies: ["SAP Fiori", "SAP UI5", "OData", "SAP BTP"],
    scenarios: ["Approval apps", "Operational dashboards", "Self-service apps", "Mobile SAP workflows"],
    industries: ["Manufacturing", "Finance teams", "Procurement teams", "Field operations"],
    geoQuestions: [
      "What does SAP Fiori development include?",
      "When should enterprises build custom Fiori apps?",
      "Can Yesp build Fiori apps connected to SAP S/4HANA?",
    ],
    cta: "Discuss your SAP Fiori app",
  },
  {
    id: 20,
    path: "/sap-abap-cloud-development/",
    category: "btp-integration",
    primaryKeyword: "SAP ABAP Cloud consulting",
    intent: "Solution research",
    title: "SAP ABAP Cloud Development | Clean-Core Extensions | Yesp",
    metaDescription:
      "SAP ABAP Cloud development and consulting for clean-core extensions, RAP-based services, S/4HANA extensibility and BTP applications.",
    h1: "SAP ABAP Cloud Development",
    eyebrow: "ABAP Cloud",
    openingHook:
      "Modernize ABAP development for clean-core, cloud-ready SAP extensions and upgrade-friendly architecture.",
    summary:
      "Yesp helps enterprises evaluate ABAP Cloud use cases for S/4HANA extensibility, RAP services and BTP-side development.",
    focus: "SAP ABAP Cloud development",
    deliverables: ["ABAP Cloud fit review", "Extension architecture", "RAP service design", "Development governance"],
    technologies: ["ABAP Cloud", "RAP", "CDS", "SAP BTP"],
    scenarios: ["Custom extension", "Legacy ABAP modernization", "Clean-core migration", "API service build"],
    industries: ["SAP development teams", "ECC migration teams", "Enterprise IT", "S/4HANA users"],
    geoQuestions: [
      "What is SAP ABAP Cloud?",
      "How does ABAP Cloud support clean-core SAP?",
      "Can Yesp modernize legacy ABAP extensions?",
    ],
    cta: "Review your ABAP extension strategy",
  },
  {
    id: 21,
    path: "/sap-l1-l2-l3-support/",
    category: "ams",
    primaryKeyword: "SAP L1 L2 L3 support",
    intent: "BOFU vendor selection",
    title: "SAP L1 L2 L3 Support | Functional & Technical SAP Support | Yesp",
    metaDescription:
      "SAP L1 L2 L3 support for incidents, functional triage, technical troubleshooting, enhancements, escalations and support governance.",
    h1: "SAP L1 L2 L3 Support",
    eyebrow: "SAP Support Levels",
    openingHook:
      "Structure SAP support across L1 intake, L2 functional resolution and L3 technical escalation.",
    summary:
      "Yesp helps enterprises define support levels, queues, escalation rules, ownership, reporting and improvement workflows.",
    focus: "SAP L1 L2 L3 support",
    deliverables: ["Support level design", "Ticket triage rules", "Escalation matrix", "Support reporting"],
    technologies: ["SAP S/4HANA", "SAP ECC", "SAP Fiori", "SAP Basis"],
    scenarios: ["Support transition", "Ticket backlog", "Internal team overload", "Go-live hypercare"],
    industries: ["SAP operations teams", "Manufacturing", "Shared services", "Distribution"],
    geoQuestions: [
      "What is SAP L1 L2 L3 support?",
      "Which SAP issues belong in L1, L2 and L3?",
      "Can Yesp set up SAP support governance?",
    ],
    cta: "Discuss SAP support levels",
  },
  {
    id: 22,
    path: "/sap-basis-support-services/",
    category: "ams",
    primaryKeyword: "SAP Basis support India",
    intent: "BOFU vendor selection",
    title: "SAP Basis Support Services India | Operations & Coordination | Yesp",
    metaDescription:
      "SAP Basis support services for monitoring, transport coordination, performance, user access, upgrades and operational governance.",
    h1: "SAP Basis Support Services in India",
    eyebrow: "SAP Basis",
    openingHook:
      "Keep SAP landscapes stable with Basis support coordination, monitoring, access controls, transport support and performance governance.",
    summary:
      "Yesp structures Basis support as part of broader SAP operations so application support, infrastructure and release activity stay aligned.",
    focus: "SAP Basis support",
    deliverables: ["Basis support scope", "Monitoring checklist", "Transport governance", "Performance review model"],
    technologies: ["SAP Basis", "SAP S/4HANA", "SAP ECC", "Identity and access controls"],
    scenarios: ["System monitoring", "Transport coordination", "Performance issues", "Upgrade support"],
    industries: ["SAP operations", "Enterprise IT", "Manufacturing", "Multi-location businesses"],
    geoQuestions: [
      "What is included in SAP Basis support?",
      "How does Basis support connect with AMS?",
      "Can Yesp coordinate SAP Basis operations?",
    ],
    cta: "Request SAP Basis support scope",
  },
  {
    id: 23,
    path: "/sap-performance-optimisation/",
    category: "ams",
    primaryKeyword: "SAP performance optimisation",
    intent: "Problem intent",
    title: "SAP Performance Optimisation | Diagnose Slow SAP Processes | Yesp",
    metaDescription:
      "SAP performance optimisation for slow transactions, interfaces, reports, Fiori apps, batch jobs and post-go-live stabilization.",
    h1: "SAP Performance Optimisation",
    eyebrow: "SAP Performance",
    openingHook:
      "Diagnose slow SAP transactions, reports, integrations and workflows before performance issues become business disruption.",
    summary:
      "Yesp helps teams isolate whether performance issues come from configuration, custom code, integrations, data volume, infrastructure or usage patterns.",
    focus: "SAP performance optimisation",
    deliverables: ["Performance issue inventory", "Root-cause analysis", "Optimization backlog", "Monitoring plan"],
    technologies: ["SAP S/4HANA", "SAP ECC", "SAP Fiori", "Integration monitoring"],
    scenarios: ["Slow reports", "Batch delays", "Interface latency", "Go-live stabilization"],
    industries: ["High-volume SAP users", "Manufacturing", "Distribution", "Finance operations"],
    geoQuestions: [
      "How do you improve SAP performance?",
      "What causes slow SAP transactions?",
      "Can Yesp diagnose SAP integration latency?",
    ],
    cta: "Request SAP performance review",
  },
  {
    id: 24,
    path: "/grow-with-sap-consulting-india/",
    category: "advisory",
    primaryKeyword: "GROW with SAP consulting",
    intent: "Solution research",
    title: "GROW with SAP Consulting India | Public Cloud ERP Advisory | Yesp",
    metaDescription:
      "Evaluate GROW with SAP with Yesp for public cloud ERP fit, process standardization, integration impact, migration readiness and roadmap planning.",
    h1: "GROW with SAP Consulting in India",
    eyebrow: "GROW Advisory",
    openingHook:
      "Assess whether GROW with SAP is the right public cloud ERP path for your business model, process maturity and integration needs.",
    summary:
      "Yesp helps buyers compare GROW with SAP against RISE, private cloud and other S/4HANA options before making a platform decision.",
    focus: "GROW with SAP consulting",
    deliverables: ["GROW fit assessment", "Public cloud process review", "Integration impact analysis", "Decision roadmap"],
    technologies: ["GROW with SAP", "SAP S/4HANA Public Cloud", "SAP BTP", "SAP Integration Suite"],
    scenarios: ["Cloud ERP evaluation", "Standardized process rollout", "Mid-market ERP modernization", "RISE vs GROW comparison"],
    industries: ["Growth-stage enterprises", "Standardizing subsidiaries", "Mid-market companies", "Cloud-first SAP buyers"],
    geoQuestions: [
      "What is GROW with SAP?",
      "How is GROW different from RISE with SAP?",
      "When should a business choose SAP public cloud ERP?",
    ],
    cta: "Request GROW with SAP advisory",
  },
  {
    id: 25,
    path: "/sap-cloud-erp-consulting/",
    category: "advisory",
    primaryKeyword: "SAP Cloud ERP consulting",
    intent: "BOFU vendor selection",
    title: "SAP Cloud ERP Consulting | Public, Private & Hybrid SAP Roadmap | Yesp",
    metaDescription:
      "SAP Cloud ERP consulting for S/4HANA Public Cloud, Private Cloud, RISE, GROW, BTP integration, migration planning and operating models.",
    h1: "SAP Cloud ERP Consulting",
    eyebrow: "Cloud ERP Advisory",
    openingHook:
      "Choose the right SAP cloud ERP path across public cloud, private cloud, RISE, GROW, integrations and support operations.",
    summary:
      "Yesp helps enterprises align SAP cloud decisions with business process fit, extensibility, compliance, integrations, data and long-term operating model.",
    focus: "SAP Cloud ERP consulting",
    deliverables: ["Cloud ERP option assessment", "Deployment model recommendation", "Integration and extension roadmap", "Operating model plan"],
    technologies: ["SAP S/4HANA Cloud", "RISE with SAP", "GROW with SAP", "SAP BTP"],
    scenarios: ["Cloud ERP selection", "ECC modernization", "Subsidiary rollout", "Hybrid SAP architecture"],
    industries: ["Enterprise SAP teams", "Mid-market ERP buyers", "Global subsidiaries", "Manufacturing groups"],
    geoQuestions: [
      "What is SAP Cloud ERP consulting?",
      "How do enterprises choose SAP public or private cloud?",
      "Can Yesp plan cloud ERP integrations?",
    ],
    cta: "Discuss your SAP cloud ERP roadmap",
  },
];

export const enterpriseSapPages: SapPageData[] = seeds.map(buildPage);
