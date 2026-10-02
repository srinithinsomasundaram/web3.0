export type UrpassIntent = "Commercial" | "Enterprise" | "Solution" | "Operational" | "Technical";

export interface UrpassPageData {
  id: number;
  path: string;
  aliases?: string[];
  primaryKeyword: string;
  intent: UrpassIntent;
  eyebrow: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  sections: {
    h2: string;
    body: string;
    items: string[];
  }[];
  directAnswers: {
    question: string;
    answer: string;
  }[];
  related: string[];
}

const baseAnswers = [
  {
    question: "What is UrPass?",
    answer:
      "UrPass is an event registration, digital ticketing and QR check-in platform developed by Yesp Corporation. It helps organisations manage registrations, issue QR passes, collect event payments and monitor attendee entry from a central event dashboard.",
  },
  {
    question: "Who is UrPass designed for?",
    answer:
      "UrPass is designed for organisations running conferences, corporate events, college events, hackathons, workshops, exhibitions and other events requiring structured registration and digital attendee check-in.",
  },
  {
    question: "Does UrPass support QR check-in?",
    answer:
      "Yes. UrPass generates digital QR passes that event teams can verify at event entry points using compatible phones or tablets.",
  },
];

const defaultSections = [
  {
    h2: "Enterprise event workflows",
    body:
      "Yesp positions UrPass for organisations that need more than a public event listing page. The focus is registration design, attendee operations, access control, payment readiness, on-ground check-in and integration with existing enterprise systems.",
    items: [
      "Custom registration fields and event landing flows",
      "Free and paid ticketing with QR pass generation",
      "Attendee list, approval and operational visibility",
      "Venue entry workflows for staff and scanners",
    ],
  },
  {
    h2: "Implementation and managed event technology",
    body:
      "Yesp can support enterprise teams, agencies and institutions that want UrPass configured, extended or integrated for a specific event model.",
    items: [
      "Event setup and launch support",
      "Custom branding and workflow advisory",
      "Integration planning for CRM, payment, WhatsApp and analytics",
      "Operational runbooks for check-in teams",
    ],
  },
  {
    h2: "Built as a product, extendable by Yesp",
    body:
      "UrPass handles the event technology foundation while Yesp provides the engineering, integration and enterprise implementation capability behind custom deployments.",
    items: [
      "Product foundation for registration and QR ticketing",
      "Custom software development around event workflows",
      "API and webhook integration planning",
      "Enterprise reporting and support options",
    ],
  },
];

const extendableByYespSection = {
  h2: "Built as a product, extendable by Yesp",
  body:
    "UrPass handles the event technology foundation while Yesp provides the engineering, integration and enterprise implementation capability behind custom deployments.",
  items: [
    "Product foundation for registration and QR ticketing",
    "Custom software development around event workflows",
    "API and webhook integration planning",
    "Enterprise reporting and support options",
  ],
};

const implementationSupportSection = {
  h2: "Implementation and managed event technology",
  body:
    "Yesp can support enterprise teams, agencies and institutions that want UrPass configured, extended or integrated for a specific event model.",
  items: [
    "Event setup and launch support",
    "Custom branding and workflow advisory",
    "Integration planning for CRM, payment, WhatsApp and analytics",
    "Operational runbooks for check-in teams",
  ],
};

export const allUrpassPages: UrpassPageData[] = [
  {
    id: 1,
    path: "/urpass/",
    aliases: ["/urpass"],
    primaryKeyword: "enterprise event technology platform",
    intent: "Commercial",
    eyebrow: "UrPass by Yesp",
    h1: "Enterprise Event Technology Powered by UrPass",
    title: "UrPass Event Technology Platform | Registration, Ticketing & QR Check-In | Yesp",
    description:
      "UrPass is Yesp's event technology platform for digital registration, ticketing, QR passes, attendee management and real-time venue check-in.",
    intro:
      "UrPass is Yesp's event technology platform for digital registration, ticketing, QR passes, attendee management and real-time venue check-in. Built for corporate events, conferences, institutions, exhibitions and large-scale event operations.",
    primaryCta: "Discuss Your Event Requirement",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: [
      "/event-registration-software-india/",
      "/enterprise-event-management-platform/",
      "/qr-code-event-check-in-software/",
      "/custom-event-software-development/",
    ],
  },
  {
    id: 2,
    path: "/event-registration-software-india/",
    aliases: ["/event-registration-software-india"],
    primaryKeyword: "event registration software India",
    intent: "Commercial",
    eyebrow: "Event Registration",
    h1: "Event Registration Software in India",
    title: "Event Registration Software India | UrPass Implementation by Yesp",
    description:
      "Event registration software in India powered by UrPass and implemented by Yesp for corporate events, conferences, institutions and managed event operations.",
    intro:
      "Use UrPass for structured event registration while Yesp helps design the event workflow, launch setup, attendee operations, payment flow and enterprise integrations.",
    primaryCta: "Request Event Platform Demo",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: [
      ...baseAnswers,
      {
        question: "How is this Yesp page different from the UrPass product website?",
        answer:
          "The UrPass product site focuses on direct event creation and SaaS usage. This Yesp page is for organisations that need implementation help, enterprise workflows, integrations or managed event technology support.",
      },
    ],
    related: ["/urpass/", "/enterprise-event-management-platform/", "/event-ticketing-platform-india/"],
  },
  {
    id: 3,
    path: "/enterprise-event-management-platform/",
    aliases: ["/enterprise-event-management-platform"],
    primaryKeyword: "enterprise event management platform",
    intent: "Enterprise",
    eyebrow: "Enterprise Events",
    h1: "Enterprise Event Management Platform",
    title: "Enterprise Event Management Platform | Registration, Ticketing & Operations | Yesp",
    description:
      "Enterprise event management platform powered by UrPass for registration, ticketing, attendee operations, QR check-in, analytics and integrations.",
    intro:
      "For enterprise events, UrPass can support registration, ticketing, payments, communication, entry management, live attendance visibility and custom integration workflows.",
    primaryCta: "Discuss Your Enterprise Event",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "End-to-end event operations",
        body:
          "Enterprise events need coordinated workflows across registration, ticketing, payments, communication, check-in and reporting.",
        items: [
          "Custom registration fields and approval workflows",
          "Capacity management and multiple ticket categories",
          "QR pass validation and attendee status tracking",
          "Live dashboard for registration and attendance",
        ],
      },
      {
        h2: "On-ground readiness",
        body:
          "Yesp helps plan how UrPass will be used by event staff, gate teams, organisers and stakeholders during the event.",
        items: [
          "Scanner role planning",
          "Multiple gate setup",
          "Duplicate scan prevention",
          "Entry records and live gate counts",
        ],
      },
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/urpass/", "/qr-code-event-check-in-software/", "/large-scale-event-registration-system/"],
  },
  {
    id: 4,
    path: "/corporate-event-registration-software/",
    aliases: ["/corporate-event-registration-software"],
    primaryKeyword: "corporate event registration software",
    intent: "Commercial",
    eyebrow: "Corporate Events",
    h1: "Corporate Event Registration Software",
    title: "Corporate Event Registration Software | UrPass for Enterprise Events | Yesp",
    description:
      "Corporate event registration software for employee events, partner conferences, dealer meets, product launches and customer events.",
    intro:
      "Plan corporate event registration for employee events, partner conferences, dealer meets, annual conferences, product launches, customer events and town halls.",
    primaryCta: "Plan Your Corporate Event",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/urpass/", "/conference-registration-software/", "/enterprise-event-management-platform/"],
  },
  {
    id: 5,
    path: "/qr-code-event-check-in-software/",
    aliases: ["/qr-code-event-check-in-software"],
    primaryKeyword: "QR code event check-in software",
    intent: "Solution",
    eyebrow: "QR Check-In",
    h1: "QR Code Event Check-In Software",
    title: "QR Code Event Check-In Software | UrPass Venue Entry | Yesp",
    description:
      "QR code event check-in software for unique QR passes, phone scanning, live check-in, duplicate prevention and multi-gate entry operations.",
    intro:
      "Use UrPass for QR event check-in across entry gates, VIP areas, staff desks or general admission with digital pass validation and attendance visibility.",
    primaryCta: "See QR Check-In in Action",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "QR pass validation",
        body:
          "UrPass issues digital QR passes that can be scanned at event entry points by authorised teams using compatible phones or tablets.",
        items: ["Unique QR passes", "Live check-in status", "Duplicate scan prevention", "Entry history"],
      },
      {
        h2: "Designed for venue operations",
        body:
          "Yesp helps map how scanners, gates, staff roles and attendee flows should work for the event.",
        items: ["Multiple gates", "Gate staff workflows", "VIP or restricted entry", "Real-time sync planning"],
      },
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/multi-gate-event-check-in-system/", "/large-scale-event-registration-system/", "/urpass/"],
  },
  {
    id: 6,
    path: "/large-scale-event-registration-system/",
    aliases: ["/large-scale-event-registration-system"],
    primaryKeyword: "large scale event registration system",
    intent: "Enterprise",
    eyebrow: "High-Volume Events",
    h1: "Large-Scale Event Registration & Check-In System",
    title: "Large-Scale Event Registration System | High-Volume Events | Yesp",
    description:
      "Large-scale event registration and check-in system for high-volume events, multiple gates, QR validation, live attendance and queue-aware operations.",
    intro:
      "Plan event registration and QR check-in for high-volume conferences, exhibitions, campus events and corporate events where attendee flow and operational visibility matter.",
    primaryCta: "Plan Your High-Volume Event",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "High-volume event readiness",
        body:
          "Large events need careful planning around registration load, payment flow, scanner concurrency, pass validation and gate operations.",
        items: [
          "Concurrent registration planning",
          "Ticket category and capacity rules",
          "Multiple gates and scanner teams",
          "Live attendance dashboard requirements",
        ],
      },
      {
        h2: "Operational planning",
        body:
          "Yesp helps event teams think through queue management, duplicate QR scans, staff roles and reporting before event day.",
        items: ["Queue-aware check-in", "Duplicate pass detection", "Entry and exit records", "Operational escalation flow"],
      },
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/multi-gate-event-check-in-system/", "/qr-code-event-check-in-software/", "/enterprise-event-management-platform/"],
  },
  {
    id: 7,
    path: "/multi-gate-event-check-in-system/",
    aliases: ["/multi-gate-event-check-in-system"],
    primaryKeyword: "multi gate event check in",
    intent: "Operational",
    eyebrow: "Gate Operations",
    h1: "Multi-Gate QR Check-In for Large Events",
    title: "Multi-Gate Event Check-In System | QR Entry Operations | Yesp",
    description:
      "Multi-gate event check-in system for Gate A, VIP gates, staff gates, exhibitor gates, scanner roles, duplicate detection and live counts.",
    intro:
      "Design QR check-in flows across general admission, VIP gates, staff gates, exhibitor desks and other entry points using UrPass and Yesp event technology planning.",
    primaryCta: "Design Your Gate Setup",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/qr-code-event-check-in-software/", "/large-scale-event-registration-system/", "/event-access-control-system/"],
  },
  {
    id: 8,
    path: "/white-label-event-registration-platform/",
    aliases: ["/white-label-event-registration-platform"],
    primaryKeyword: "white label event registration platform",
    intent: "Enterprise",
    eyebrow: "White-Label Events",
    h1: "White-Label Event Registration Platform",
    title: "White-Label Event Registration Platform | UrPass + Yesp",
    description:
      "White-label event registration platform options for event agencies, corporates, universities and associations using UrPass and Yesp implementation support.",
    intro:
      "Use UrPass as the event technology foundation and work with Yesp to plan branded registration experiences for agencies, corporates, universities and associations.",
    primaryCta: "Discuss White-Label Event Setup",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/custom-event-software-development/", "/event-management-software-for-agencies/", "/urpass/"],
  },
  {
    id: 9,
    path: "/custom-event-software-development/",
    aliases: ["/custom-event-software-development"],
    primaryKeyword: "custom event software development",
    intent: "Enterprise",
    eyebrow: "Custom Event Software",
    h1: "Custom Event Platform Development for Enterprise Events",
    title: "Custom Event Software Development | UrPass Foundation + Yesp Engineering",
    description:
      "Custom event software development using UrPass as the platform foundation with Yesp engineering for CRM, ERP, SSO, HRMS, API and analytics integrations.",
    intro:
      "Use UrPass as the platform foundation and extend the event workflow through Yesp engineering for enterprise-specific registrations, integrations, dashboards and custom apps.",
    primaryCta: "Discuss Your Event Platform",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "Extend UrPass for enterprise workflows",
        body:
          "Yesp can help teams build around UrPass when event operations need custom flows beyond standard registration and QR ticketing.",
        items: ["CRM integration", "ERP or HRMS sync", "Custom dashboards", "Mobile and web app extensions"],
      },
      {
        h2: "Useful integration scenarios",
        body:
          "Custom development is most valuable when an event process must connect to existing systems or internal teams.",
        items: ["SSO", "Payment gateways", "WhatsApp and email flows", "Analytics and API layers"],
      },
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/event-registration-api-integration/", "/enterprise-event-management-platform/", "/urpass/"],
  },
  {
    id: 10,
    path: "/event-registration-api-integration/",
    aliases: ["/event-registration-api-integration"],
    primaryKeyword: "event registration API",
    intent: "Technical",
    eyebrow: "Event APIs",
    h1: "Event Registration API & Enterprise Integration",
    title: "Event Registration API Integration | UrPass Webhooks & Enterprise Systems | Yesp",
    description:
      "Event registration API and enterprise integration planning for attendee data, check-in events, payment events, CRM sync, ERP sync and webhook callbacks.",
    intro:
      "For technical teams, Yesp can help plan event registration APIs, attendee sync, check-in data flows, payment events, CRM updates and webhook callbacks around UrPass.",
    primaryCta: "Discuss Your Integration",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "Integration use cases",
        body:
          "Event data often needs to move into CRMs, ERPs, marketing automation, analytics tools and internal dashboards.",
        items: ["Registration API planning", "Attendee API flows", "Check-in event sync", "Payment event callbacks"],
      },
      {
        h2: "Technical workflow design",
        body:
          "Yesp helps define integration ownership, data objects, authentication, failure handling and reporting needs before implementation.",
        items: ["REST API planning", "Webhook callbacks", "CRM and ERP sync", "Marketing automation triggers"],
      },
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/custom-event-software-development/", "/enterprise-event-management-platform/", "/urpass/"],
  },
  {
    id: 11,
    path: "/event-ticketing-platform-india/",
    aliases: ["/event-ticketing-platform-india"],
    primaryKeyword: "event ticketing platform India",
    intent: "Commercial",
    eyebrow: "Event Ticketing",
    h1: "Event Ticketing Platform in India",
    title: "Event Ticketing Platform India | QR Tickets, UPI & Check-In | Yesp",
    description:
      "Event ticketing platform in India powered by UrPass for free and paid tickets, QR passes, attendee lists, payments and event entry operations.",
    intro:
      "Use UrPass for event ticketing while Yesp helps plan the ticket categories, payment flow, QR validation, attendee communication and on-ground operations.",
    primaryCta: "Discuss Your Ticketing Requirement",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/event-ticketing-with-upi-payments/", "/qr-code-event-check-in-software/", "/urpass/"],
  },
  {
    id: 12,
    path: "/event-attendee-management-software/",
    aliases: ["/event-attendee-management-software"],
    primaryKeyword: "attendee management software",
    intent: "Commercial",
    eyebrow: "Attendee Management",
    h1: "Event Attendee Management Software",
    title: "Event Attendee Management Software | Registration Lists & Check-In | Yesp",
    description:
      "Attendee management software for event registration lists, QR ticket status, approval workflows, check-in tracking and operational visibility.",
    intro:
      "Manage attendee records, ticket status, approvals, check-in state and live attendance workflows using UrPass with Yesp implementation support.",
    primaryCta: "Request Attendee Management Demo",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/event-registration-software-india/", "/real-time-event-attendance-tracking/", "/enterprise-event-management-platform/"],
  },
  {
    id: 13,
    path: "/event-access-control-system/",
    aliases: ["/event-access-control-system"],
    primaryKeyword: "event access control system",
    intent: "Enterprise",
    eyebrow: "Access Control",
    h1: "Event Access Control System",
    title: "Event Access Control System | QR Entry, Gates & Permissions | Yesp",
    description:
      "Event access control system for QR pass validation, scanner roles, gate setup, restricted zones, duplicate prevention and entry records.",
    intro:
      "Design access control for events with QR passes, gate assignments, scanner roles, entry history and rules for VIP, staff, exhibitor and general admission areas.",
    primaryCta: "Discuss Your Access Setup",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/multi-gate-event-check-in-system/", "/qr-code-event-check-in-software/", "/large-scale-event-registration-system/"],
  },
  {
    id: 14,
    path: "/conference-registration-software/",
    aliases: ["/conference-registration-software"],
    primaryKeyword: "conference registration software",
    intent: "Commercial",
    eyebrow: "Conferences",
    h1: "Conference Registration Software",
    title: "Conference Registration Software | UrPass for Conferences | Yesp",
    description:
      "Conference registration software for attendee signups, ticketing, QR passes, check-in, session operations and enterprise event workflows.",
    intro:
      "Plan conference registration for business conferences, industry events, professional summits, partner meets and knowledge events using UrPass and Yesp.",
    primaryCta: "Plan Your Conference",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/corporate-conference-management-platform/", "/enterprise-event-management-platform/", "/qr-code-event-check-in-software/"],
  },
  {
    id: 15,
    path: "/exhibition-registration-software/",
    aliases: ["/exhibition-registration-software"],
    primaryKeyword: "exhibition registration software",
    intent: "Commercial",
    eyebrow: "Exhibitions",
    h1: "Exhibition Registration Software",
    title: "Exhibition Registration Software | Visitor Registration & QR Entry | Yesp",
    description:
      "Exhibition registration software for visitor signups, exhibitor access, QR passes, multi-gate entry and live attendance operations.",
    intro:
      "Use UrPass for exhibition visitor registration, exhibitor entry workflows, QR validation and operational reporting across large exhibition venues.",
    primaryCta: "Discuss Your Exhibition",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/large-scale-event-registration-system/", "/multi-gate-event-check-in-system/", "/event-access-control-system/"],
  },
  {
    id: 16,
    path: "/corporate-conference-management-platform/",
    aliases: ["/corporate-conference-management-platform"],
    primaryKeyword: "corporate conference management platform",
    intent: "Enterprise",
    eyebrow: "Corporate Conferences",
    h1: "Corporate Conference Management Platform",
    title: "Corporate Conference Management Platform | Enterprise Events | Yesp",
    description:
      "Corporate conference management platform for registration, QR check-in, attendee lists, communication, reporting and enterprise event operations.",
    intro:
      "Run corporate conferences with structured registration, ticketing, attendee operations, check-in workflows and Yesp support for enterprise requirements.",
    primaryCta: "Request Enterprise Demo",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/conference-registration-software/", "/corporate-event-registration-software/", "/enterprise-event-management-platform/"],
  },
  {
    id: 17,
    path: "/college-event-management-platform/",
    aliases: ["/college-event-management-platform"],
    primaryKeyword: "college event management platform",
    intent: "Commercial",
    eyebrow: "Campus Events",
    h1: "College Event Management Platform",
    title: "College Event Management Platform | UrPass Campus Events | Yesp",
    description:
      "College event management platform for fests, workshops, hackathons, symposiums, registrations, QR passes and campus check-in operations.",
    intro:
      "Use UrPass for college events such as fests, workshops, hackathons, symposiums and department events, with Yesp support for campus event workflows.",
    primaryCta: "Discuss Campus Events",
    secondaryCta: "Explore UrPass Campus",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/university-event-management-system/", "/event-registration-software-india/", "/qr-code-event-check-in-software/"],
  },
  {
    id: 18,
    path: "/university-event-management-system/",
    aliases: ["/university-event-management-system"],
    primaryKeyword: "university event management system",
    intent: "Enterprise",
    eyebrow: "University Events",
    h1: "University Event Management System",
    title: "University Event Management System | UrPass Campus Platform | Yesp",
    description:
      "University event management system for registrations, QR passes, student events, seminars, conferences, campus check-in and reporting.",
    intro:
      "Plan university event operations for seminars, convocations, cultural events, workshops, student programs and campus conferences using UrPass.",
    primaryCta: "Explore UrPass Campus",
    secondaryCta: "Discuss Campus Events",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/college-event-management-platform/", "/large-scale-event-registration-system/", "/event-attendee-management-software/"],
  },
  {
    id: 19,
    path: "/event-ticketing-with-upi-payments/",
    aliases: ["/event-ticketing-with-upi-payments"],
    primaryKeyword: "event ticketing with UPI",
    intent: "Commercial",
    eyebrow: "Event Payments",
    h1: "Event Ticketing with UPI Payments",
    title: "Event Ticketing with UPI Payments | UrPass + Yesp",
    description:
      "Event ticketing with UPI payments for paid events, QR ticket issuance, payment status, attendee records and check-in workflows.",
    intro:
      "Use UrPass to plan paid event ticketing with payment collection, QR ticket generation and check-in workflows for Indian event operations.",
    primaryCta: "Set Up Event Payments",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "Paid event workflows",
        body:
          "Paid events need clear ticket categories, payment state, attendee confirmation, QR pass issuance and reconciliation planning.",
        items: ["UPI-friendly payment journeys", "Ticket status tracking", "Paid attendee lists", "QR pass generation after payment"],
      },
      implementationSupportSection,
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/event-ticketing-platform-india/", "/event-registration-software-india/", "/event-registration-api-integration/"],
  },
  {
    id: 20,
    path: "/event-registration-with-whatsapp-tickets/",
    aliases: ["/event-registration-with-whatsapp-tickets"],
    primaryKeyword: "WhatsApp event ticketing",
    intent: "Solution",
    eyebrow: "WhatsApp Tickets",
    h1: "Event Registration with WhatsApp Tickets",
    title: "WhatsApp Event Ticketing | Registration and QR Pass Flow | Yesp",
    description:
      "WhatsApp event ticketing flow planning for registration confirmations, QR pass delivery, reminders and attendee communication.",
    intro:
      "Plan how event registrations, QR tickets and reminders can flow through WhatsApp-style attendee communication around UrPass event operations.",
    primaryCta: "See WhatsApp Ticket Flow",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/event-registration-software-india/", "/event-ticketing-platform-india/", "/custom-event-software-development/"],
  },
  {
    id: 21,
    path: "/event-management-software-for-agencies/",
    aliases: ["/event-management-software-for-agencies"],
    primaryKeyword: "event software for event agencies",
    intent: "Enterprise",
    eyebrow: "Event Agencies",
    h1: "Event Management Software for Agencies",
    title: "Event Management Software for Event Agencies | UrPass + Yesp",
    description:
      "Event management software for agencies handling registrations, branded event pages, QR passes, client reporting and managed event operations.",
    intro:
      "Event agencies can use UrPass as a repeatable event technology foundation while working with Yesp on client-specific workflows, branding and integrations.",
    primaryCta: "Talk to Event Technology Team",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/white-label-event-registration-platform/", "/custom-event-software-development/", "/urpass/"],
  },
  {
    id: 22,
    path: "/real-time-event-attendance-tracking/",
    aliases: ["/real-time-event-attendance-tracking"],
    primaryKeyword: "event attendance tracking software",
    intent: "Solution",
    eyebrow: "Live Attendance",
    h1: "Real-Time Event Attendance Tracking",
    title: "Real-Time Event Attendance Tracking | QR Check-In Dashboard | Yesp",
    description:
      "Real-time event attendance tracking for QR check-ins, live gate counts, attendee status, entry history and operational reporting.",
    intro:
      "Track event attendance as guests check in with QR passes, giving organisers visibility into entry progress, gate operations and attendee status.",
    primaryCta: "See Live Attendance Tracking",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/qr-code-event-check-in-software/", "/event-attendee-management-software/", "/multi-gate-event-check-in-system/"],
  },
  {
    id: 23,
    path: "/event-management-platform-with-webhooks/",
    aliases: ["/event-management-platform-with-webhooks"],
    primaryKeyword: "event management API webhooks",
    intent: "Technical",
    eyebrow: "Webhooks",
    h1: "Event Management Platform with Webhooks",
    title: "Event Management API Webhooks | Registration and Check-In Events | Yesp",
    description:
      "Event management platform with webhook integration planning for registration events, payment updates, check-in events and downstream system sync.",
    intro:
      "Plan webhook-based event workflows so registrations, payment changes and check-in activity can trigger updates in CRM, analytics, marketing or internal systems.",
    primaryCta: "Talk to Integration Team",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "Webhook-driven event operations",
        body:
          "Webhooks help event platforms notify downstream systems when important attendee and ticketing events happen.",
        items: ["Registration callbacks", "Payment status events", "Check-in events", "CRM or analytics sync"],
      },
      implementationSupportSection,
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/event-registration-api-integration/", "/custom-event-software-development/", "/enterprise-event-management-platform/"],
  },
  {
    id: 24,
    path: "/event-technology-consulting-india/",
    aliases: ["/event-technology-consulting-india"],
    primaryKeyword: "event technology company India",
    intent: "Enterprise",
    eyebrow: "Event Technology Consulting",
    h1: "Event Technology Consulting in India",
    title: "Event Technology Company India | UrPass Implementation & Consulting | Yesp",
    description:
      "Event technology consulting in India by Yesp for registration, ticketing, QR check-in, attendee operations, integrations and custom event software.",
    intro:
      "Yesp helps organisations evaluate, implement and extend event technology using UrPass as the product foundation for registration, ticketing and check-in workflows.",
    primaryCta: "Talk to Event Technology Team",
    secondaryCta: "Explore UrPass",
    sections: defaultSections,
    directAnswers: baseAnswers,
    related: ["/urpass/", "/enterprise-event-management-platform/", "/custom-event-software-development/"],
  },
  {
    id: 25,
    path: "/custom-event-registration-platform/",
    aliases: ["/custom-event-registration-platform"],
    primaryKeyword: "custom event registration software",
    intent: "Enterprise",
    eyebrow: "Custom Registration",
    h1: "Custom Event Registration Platform",
    title: "Custom Event Registration Software | UrPass + Yesp Engineering",
    description:
      "Custom event registration software using UrPass as a foundation with Yesp engineering for branded workflows, integrations and enterprise event operations.",
    intro:
      "Build custom event registration workflows around UrPass when your event needs specialised fields, approvals, ticketing logic, integrations or branded attendee experiences.",
    primaryCta: "Discuss Custom Requirements",
    secondaryCta: "Explore UrPass",
    sections: [
      {
        h2: "Custom registration workflows",
        body:
          "Some events require registration logic that goes beyond a standard form, especially when approvals, attendee categories or integrations are involved.",
        items: ["Custom fields", "Approval workflows", "Capacity rules", "Branded attendee journeys"],
      },
      implementationSupportSection,
      extendableByYespSection,
    ],
    directAnswers: baseAnswers,
    related: ["/custom-event-software-development/", "/event-registration-api-integration/", "/urpass/"],
  },
];

export function getUrpassPage(pathname: string) {
  const clean = pathname.trim();
  const withoutTrailing = clean.replace(/\/$/, "");
  return allUrpassPages.find((page) => {
    const pageWithout = page.path.replace(/\/$/, "");
    if (clean === page.path || clean === pageWithout || withoutTrailing === pageWithout) {
      return true;
    }
    return page.aliases?.some((alias) => alias.replace(/\/$/, "") === withoutTrailing);
  });
}

export function generateUrpassSchemas(page: UrpassPageData) {
  const canonical = `https://yespstudio.com${page.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://yespstudio.com/#organization",
      name: "Yesp Corporation",
      url: "https://yespstudio.com",
      logo: "https://yespstudio.com/favicon.png",
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${canonical}#software`,
      name: "UrPass",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://urpass.space",
      description:
        "UrPass is an event registration, digital ticketing and QR check-in platform developed by Yesp Corporation.",
      author: { "@id": "https://yespstudio.com/#organization" },
      featureList: [
        "Event registration",
        "Digital ticketing",
        "QR passes",
        "QR check-in",
        "Attendee management",
        "Event payments",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: page.h1,
      serviceType: page.primaryKeyword,
      provider: { "@id": "https://yespstudio.com/#organization" },
      areaServed: [{ "@type": "Country", name: "India" }],
      description: page.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: page.directAnswers.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://yespstudio.com/" },
        { "@type": "ListItem", position: 2, name: "UrPass", item: "https://yespstudio.com/urpass/" },
        { "@type": "ListItem", position: 3, name: page.h1, item: canonical },
      ],
    },
  ];
}
