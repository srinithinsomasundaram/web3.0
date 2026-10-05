import { MethodologyStep } from "./types";

export const defaultMethodology: MethodologyStep[] = [
  {
    step: "01",
    name: "Discover",
    desc: "We analyze your operations, bottlenecks, manual workflows, and system data flows to establish the exact technical architecture required.",
  },
  {
    step: "02",
    name: "Design",
    desc: "Architect bespoke relational data schemas, integration contracts, role-based access policies, and intuitive operator interfaces.",
  },
  {
    step: "03",
    name: "Build",
    desc: "Develop high-performance enterprise systems using modern cloud backends, resilient databases, automated testing, and clean code standards.",
  },
  {
    step: "04",
    name: "Integrate",
    desc: "Connect seamlessly with existing ERPs (SAP, Tally, Zoho, Oracle), CRMs, payment gateways, IoT hardware, and custom APIs with zero latency.",
  },
  {
    step: "05",
    name: "Scale",
    desc: "Deploy on dedicated cloud infrastructure with enterprise monitoring, autonomous AI enhancements, 99.99% SLA reliability, and full IP handover.",
  },
];

export const whatYespDoesStandard =
  "Yesp Corporation is a business technology partner that builds custom enterprise software, AI automation, business systems and integrations for organisations in manufacturing, supply chain, healthcare and technology.";

export const defaultCta = {
  headline: "Find the technology opportunity inside your business.",
  description:
    "Tell us where operations are slow, manual or disconnected. Yesp will map the problem and recommend the software, AI or integration architecture needed to solve it.",
  buttonText: "Book a 30-Minute Discovery Call",
  subtext:
    "Direct discussion with engineering leadership · No generic sales pitch · Clear technical roadmap",
};
