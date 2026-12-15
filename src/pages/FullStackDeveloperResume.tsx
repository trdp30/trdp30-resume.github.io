import { useEffect, useRef, useState } from "react";
import DownloadButton from "../components/DownloadButton";

const data = {
  name: "Trideep Kumar Das",
  email: "trdp30@gmail.com",
  phone: "+91 9706055724",
  location: "Bengaluru, India",
  github: "github.com/trdp30",
  linkedin: "linkedin.com/in/trideep-das-817962133",
};

// The browser uses document.title as the default filename when the page is
// printed to PDF, so set it to a role-specific filename for this position.
const PDF_FILE_NAME =
  "Full-Stack Developer | React, Node.js, TypeScript, SQL | 8 Years | Trideep Kumar Das";

export const FullStackDeveloperResume = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = PDF_FILE_NAME;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleDownloadPDF = async () => {
    setLoading(true);
    await window.print();
    setLoading(false);
  };

  return (
    <div className="relative">
      <DownloadButton handleDownloadPDF={handleDownloadPDF} loading={loading} />
      <div
        ref={contentRef}
        className="container mx-auto p-6 max-w-4xl print:p-0 print:max-w-none bg-white font-sans text-black"
      >
        {/* Header Section */}
        <header
          className="mb-2 pb-2 border-b-2 border-black"
          itemScope
          itemType="https://schema.org/Person"
        >
          <h1
            className="text-3xl font-bold mb-1 uppercase tracking-tight text-black opacity-[0.8] print:opacity-100"
            itemProp="name"
          >
            {data.name.toUpperCase()}
          </h1>
          <meta itemProp="email" content={data.email} />
          <meta itemProp="telephone" content={data.phone} />
          <div
            itemProp="address"
            itemScope
            itemType="https://schema.org/PostalAddress"
          >
            <meta itemProp="addressLocality" content="Bengaluru" />
            <meta itemProp="addressCountry" content="India" />
          </div>
          <p className="text-lg font-bold mb-2 text-black" itemProp="jobTitle">
            Full-Stack Developer | Front-End &amp; Back-End · React · Node.js ·
            TypeScript · SQL
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-black">
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="text-black">{data.phone}</span>
            </div>
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="text-black">{data.email}</span>
            </div>
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-1.002-.014-1.845-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              <a
                className="text-black underline hover:no-underline"
                href="https://github.com/trdp30"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <a
                className="text-black underline hover:no-underline"
                href="https://linkedin.com/in/trideep-das-817962133"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-black">{data.location}</span>
            </div>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-2 pb-2 border-b border-black">
          <h2 className="text-lg font-bold mb-1 text-black uppercase">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-black">
            <strong>Full-Stack Developer</strong> with <strong>8 years</strong>{" "}
            shipping <strong>production applications end-to-end</strong> — both{" "}
            <strong>front-end</strong> (<strong>React</strong>,{" "}
            <strong>TypeScript</strong>, React Native) and{" "}
            <strong>back-end</strong> (<strong>Node.js</strong> services,{" "}
            <strong>REST</strong> / <strong>GraphQL</strong> APIs,{" "}
            <strong>PostgreSQL</strong>). Comfortable across{" "}
            <strong>multiple languages</strong> — TypeScript, JavaScript,{" "}
            <strong>SQL / PL&#47;pgSQL</strong>, and Kotlin (native Android) — and
            at home <strong>reading and contributing to unfamiliar codebases</strong>,
            understanding the architecture of a complete system before changing it.
            Strong, methodical <strong>debugger</strong>: I{" "}
            <strong>trace requests and data across the browser, front-end,
            APIs, services, databases, and external integrations</strong> to
            isolate the real failure. Currently <strong>Founder</strong> at{" "}
            <strong>LocalityAI (Veerluit Pvt Ltd)</strong>, where I architected
            and built an AI-native product solo; previously{" "}
            <strong>Staff Engineer &amp; Tech Lead</strong> at Talview. Heavy
            daily use of AI coding tools paired with disciplined{" "}
            <strong>review of AI-generated code</strong> for{" "}
            <strong>correctness, completeness, performance, security, and
            maintainability</strong>. Delivered <strong>40% faster load times</strong>,{" "}
            <strong>85%+ test coverage</strong>, and{" "}
            <strong>70% fewer production bugs</strong>.
          </p>
        </section>

        {/* Technical Skills */}
        <section
          className="mb-2 pb-2 border-b border-black"
          itemScope
          itemType="https://schema.org/ItemList"
        >
          <h2 className="text-lg font-bold mb-1 text-black uppercase">
            Technical Skills
          </h2>
          <meta itemProp="name" content="Technical Skills" />
          <div className="text-sm text-black space-y-0.5">
            <p>
              <span className="font-semibold">Languages:</span>{" "}
              <span itemProp="itemListElement">
                TypeScript, JavaScript (ES6+), SQL / PL&#47;pgSQL, HTML5, CSS3,
                Kotlin (native Android modules)
              </span>
            </p>
            <p>
              <span className="font-semibold">Front-End:</span>{" "}
              <span itemProp="itemListElement">
                React, React Native, Redux Toolkit / RTK Query, React Query,
                Context API, Module Federation, Tailwind CSS, Responsive &amp;
                Accessible UI, browser application state
              </span>
            </p>
            <p>
              <span className="font-semibold">Back-End:</span>{" "}
              <span itemProp="itemListElement">
                Node.js (Express, Hono, Fastify), REST &amp; GraphQL (Hasura)
                APIs, API contract design, microservices, Prisma, server-side
                auth &amp; business logic
              </span>
            </p>
            <p>
              <span className="font-semibold">Databases &amp; Persistence:</span>{" "}
              <span itemProp="itemListElement">
                PostgreSQL, pgvector, PostGIS, Firebase, DB triggers,
                multi-tenant data isolation, data modeling &amp; migrations
              </span>
            </p>
            <p>
              <span className="font-semibold">
                APIs, Auth &amp; Integration:
              </span>{" "}
              <span itemProp="itemListElement">
                REST / GraphQL / WebSocket, OAuth2 / OIDC (WorkOS AuthKit), JWT /
                RBAC, third-party integrations (Razorpay, Contentful), webhooks
              </span>
            </p>
            <p>
              <span className="font-semibold">
                Cloud, Deployment &amp; Networking:
              </span>{" "}
              <span itemProp="itemListElement">
                GCP (Cloud Run), Docker, Git, GitHub Actions, CI/CD, HTTP /
                networking, environment &amp; secrets configuration
              </span>
            </p>
            <p>
              <span className="font-semibold">
                Debugging, Testing &amp; Observability:
              </span>{" "}
              <span itemProp="itemListElement">
                Full-stack request tracing, Jest, React Testing Library,
                Playwright, Cypress, Vitest, Sentry, OpenTelemetry
              </span>
            </p>
            <p>
              <span className="font-semibold">AI Tooling &amp; Code Review:</span>{" "}
              <span itemProp="itemListElement">
                Reviewing AI-generated code (correctness, security, performance,
                maintainability), Claude Code, Cursor, Codex, MCP &amp; RAG agents
              </span>
            </p>
          </div>
        </section>

        {/* Full-Stack Strengths — mapped to the role */}
        <section className="mb-2 pb-2 border-b border-black">
          <h2 className="text-lg font-bold mb-1 text-black uppercase">
            Full-Stack Strengths
          </h2>
          <ul className="list-disc list-inside text-sm space-y-0.5 text-black">
            <li>
              <strong>End-to-end feature delivery</strong> — implement
              user-facing features together with the{" "}
              <strong>services, APIs, and data models</strong> that back them,
              owning the slice from UI to database.
            </li>
            <li>
              <strong>Cross-stack tracing &amp; debugging</strong> — follow a
              request from the <strong>browser</strong> through{" "}
              <strong>front-end state</strong>, <strong>API contracts</strong>,{" "}
              <strong>services</strong>, <strong>persistence</strong>, and{" "}
              <strong>external integrations</strong> to find and fix the root
              cause of failures.
            </li>
            <li>
              <strong>Works in unfamiliar codebases</strong> — comfortable
              dropping into an existing repository, mapping its{" "}
              <strong>architecture</strong>, and making safe, correct changes in
              languages and frameworks I did not write.
            </li>
            <li>
              <strong>Reviews AI-generated solutions</strong> — evaluate
              AI-written code for <strong>correctness, completeness,
              performance, security, and maintainability</strong> before it
              ships, retaining full human ownership of quality.
            </li>
          </ul>
        </section>

        {/* Professional Experience */}
        <section className="mb-2 pb-2 border-b border-black">
          <h2 className="text-lg font-bold mb-1.5 text-black uppercase">
            Professional Experience
          </h2>

          {/* LocalityAI / Veerluit */}
          <div
            className="mb-3"
            itemScope
            itemType="https://schema.org/OrganizationRole"
          >
            <div className="flex justify-between items-start mb-0.5">
              <h3
                className="text-base font-semibold text-black"
                itemProp="jobTitle"
              >
                Founder &amp; Full-Stack Engineer
              </h3>
              <span className="text-sm text-black font-medium">
                June 2026 - Present
              </span>
            </div>
            <p className="text-sm font-semibold text-black mb-1">
              LocalityAI (Veerluit Pvt Ltd) — Bengaluru, India (Remote)
            </p>

            <ul className="list-disc list-inside text-sm space-y-1 text-black">
              <li>
                Architected and built an AI-native, multi-tenant SaaS{" "}
                <strong>end-to-end, solo</strong> — a{" "}
                <strong>React Native</strong> app (live on Google Play) and a{" "}
                <strong>Module Federation</strong> web super-app, backed by{" "}
                <strong>Node.js</strong> (Express, Hono, Fastify) services.
              </li>
              <li>
                Designed the back-end and its{" "}
                <strong>API contracts</strong> — <strong>GraphQL</strong> and{" "}
                <strong>REST</strong> APIs (Hasura) over{" "}
                <strong>PostgreSQL</strong> with <strong>Prisma</strong>, and{" "}
                <strong>10+ containerized microservices</strong> on{" "}
                <strong>Docker</strong> / <strong>GCP Cloud Run</strong> with{" "}
                <strong>GitHub Actions</strong> deployment.
              </li>
              <li>
                Implemented <strong>authentication</strong> as an{" "}
                <strong>OAuth 2.1 resource server</strong> — OAuth2 / OIDC via{" "}
                <strong>WorkOS AuthKit</strong> with JWT verification against
                JWKS and issuer / audience / scope validation — plus{" "}
                <strong>JWT / RBAC</strong> and secure in-app{" "}
                <strong>payments (Razorpay)</strong>.
              </li>
              <li>
                Operate the live system end-to-end: diagnose issues across{" "}
                <strong>application state, networking, persistence, and
                deployment</strong>, with observability via{" "}
                <strong>Sentry</strong> and <strong>OpenTelemetry</strong>.
              </li>
              <li>
                Build an <strong>agentic AI layer</strong> (MCP tool ecosystem,
                RAG over pgvector) and routinely{" "}
                <strong>review AI-generated code</strong> for correctness,
                security, and maintainability before merging.
              </li>
            </ul>
          </div>

          {/* Talview */}
          <div
            className="mb-1"
            itemScope
            itemType="https://schema.org/OrganizationRole"
          >
            <div className="flex justify-between items-start mb-0.5">
              <h3
                className="text-base font-semibold text-black"
                itemProp="jobTitle"
              >
                Staff Engineer &amp; Tech Lead (Full-Stack)
              </h3>
              <span className="text-sm text-black font-medium">
                June 2018 - May 2026
              </span>
            </div>
            <div
              itemProp="worksFor"
              itemScope
              itemType="https://schema.org/Organization"
            >
              <p className="text-sm font-semibold text-black mb-1" itemProp="name">
                Talview — Bengaluru, India (Remote, distributed global teams)
              </p>
            </div>

            <ul className="list-disc list-inside text-sm space-y-1 text-black">
              <li>
                Built and scaled modern <strong>React / TypeScript</strong> web
                applications serving thousands of concurrent users, developing
                and consuming <strong>REST</strong> and <strong>GraphQL</strong>{" "}
                APIs on a <strong>Node.js</strong> back-end.
              </li>
              <li>
                Routinely <strong>traced defects across the full stack</strong>{" "}
                — browser, front-end state, API contracts, services, and the
                database — to diagnose failures in{" "}
                <strong>authentication, persistence, and networking</strong>.
              </li>
              <li>
                Led migration from legacy <strong>Ember.js</strong> to a{" "}
                <strong>React / TypeScript micro-frontend</strong> architecture
                (<strong>Module Federation</strong>, <strong>Nx monorepo</strong>
                ), requiring deep work inside a large existing codebase and
                improving development velocity by <strong>35%</strong>.
              </li>
              <li>
                Delivered real-time proctoring experiences with{" "}
                <strong>WebRTC</strong>, <strong>HLS streaming</strong>, and{" "}
                <strong>WebSocket</strong>, and resilient{" "}
                <strong>direct-to-S3 multipart uploads</strong> (98% success
                rate) with retry logic.
              </li>
              <li>
                Drove <strong>40% faster load times</strong>,{" "}
                <strong>85%+ test coverage</strong>, and{" "}
                <strong>70% fewer production bugs</strong> through performance
                work, testing, and <strong>CI/CD</strong> automation.
              </li>
              <li>
                <strong>Led and mentored a team of 7-10 engineers</strong>, set
                coding standards, and ran <strong>code reviews</strong> (5,590
                GitHub contributions in 2024, highest in the organization).
              </li>
            </ul>
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mb-2 pb-2 border-b border-black">
          <h2 className="text-lg font-bold mb-1 text-black uppercase">
            Selected Projects
          </h2>

          <div className="mb-2">
            <div className="flex flex-wrap items-baseline gap-2 mb-0.5">
              <h3 className="text-base font-semibold text-black">
                Multi-Tenant Appointment Booking Platform
              </h3>
              <span className="text-xs text-black italic">
                React, Module Federation, Node.js, Hasura, PostgreSQL
              </span>
            </div>
            <ul className="list-disc list-inside text-sm space-y-0.5 text-black ml-2">
              <li>
                Built front-end and back-end together — a{" "}
                <strong>Module Federation</strong> UI plus a{" "}
                <strong>Node.js / Hasura</strong> API over{" "}
                <strong>PostgreSQL</strong> with{" "}
                <strong>triggers</strong> for automatic queue position
                calculation and tenant-isolated data.
              </li>
            </ul>
          </div>

          <div className="mb-1">
            <div className="flex flex-wrap items-baseline gap-2 mb-0.5">
              <h3 className="text-base font-semibold text-black">
                Jatayat — Real-Time Transportation Tracking
              </h3>
              <span className="text-xs text-black italic">
                React Native, Kotlin (native Android), GraphQL, Firebase,
                PostgreSQL
              </span>
            </div>
            <ul className="list-disc list-inside text-sm space-y-0.5 text-black ml-2">
              <li>
                Built cross-platform mobile apps with a{" "}
                <strong>GraphQL</strong> back-end and sub-second live location
                updates, dropping into <strong>native Android (Kotlin)</strong>{" "}
                modules where platform APIs required it.
              </li>
            </ul>
          </div>
        </section>

        {/* Key Achievements */}
        <section
          className="mb-2 pb-2 border-b border-black"
        >
          <h2 className="text-lg font-bold mb-1 text-black uppercase">
            Key Achievements
          </h2>
          <ul className="list-disc list-inside text-sm space-y-0.5 text-black">
            <li>
              Founded and <strong>solo-built</strong> an AI-native SaaS product
              from idea to production (front-end, back-end, data, and infra),
              live on the Google Play Store.
            </li>
            <li>
              <strong>5,590 GitHub contributions</strong> in 2024 — highest in
              the organization.
            </li>
            <li>
              Multiple engineering awards: Production Engineering Champion,
              Annual Champion, and Engineering Champion.
            </li>
            <li>
              <strong>40% faster load times</strong>,{" "}
              <strong>85%+ test coverage</strong>, and{" "}
              <strong>70% fewer production bugs</strong> across React / Node.js
              products.
            </li>
          </ul>
        </section>

        {/* Education */}
        <section
          className="relative"
          itemScope
          itemType="https://schema.org/EducationalOccupationalCredential"
        >
          <h2 className="text-lg font-bold mb-1 uppercase text-black">
            Education
          </h2>
          <div itemScope itemType="https://schema.org/EducationalOrganization">
            <p className="text-sm text-black">
              <strong itemProp="credentialCategory">
                Master of Computer Applications (MCA)
              </strong>
              {" — "}
              <span itemProp="name">
                Sikkim Manipal Institute of Technology (SMIT)
              </span>
              {" | 2015 - 2018"}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default FullStackDeveloperResume;
