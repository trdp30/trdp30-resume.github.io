# Résumé Master Data — Trideep Kumar Das

**Purpose.** Single source of truth for building future résumés. When the resume
collection was consolidated to three canonical pages (Full-Stack, Senior
Front-End, Lead — see `src/pages/`), ~23 role-tailored pages were deleted. This
file preserves every reusable, grounded point from those pages so new résumés can
be assembled from here instead of re-deriving or re-inflating content.

> **Grounding rule (read first).** Only claim what is actually true. Section
> [§12 Do-NOT-claim](#12-do-not-claim--unverified--keyword-stuffing) lists phrasing
> that appeared in deleted résumés but is **not grounded** — never reuse it as fact.
> The authority on grounded facts is the agent memory `resume-grounded-facts`.
> The old page sources remain in git history if you need exact wording.

---

## 1. Identity & Contact

- **Name:** Trideep Kumar Das
- **Location:** Bengaluru, India (open to 100% remote; works across global/EU time zones)
- **Email:** trdp30@gmail.com
- **Phone:** +91 9706055724
- **GitHub:** https://github.com/trdp30
- **LinkedIn:** https://linkedin.com/in/trideep-das-817962133
- **Portfolio:** http://profile.trideep.co.in/
- **Product (LocalityAI):** https://localityai.in/ · Google Play `id=com.localityai`
- **Education:** Master of Computer Applications (MCA), Sikkim Manipal Institute of Technology (SMIT), 2015–2018 (STEM)

---

## 2. Grounded Facts (canonical)

- **Total experience: 8 years.** NOT "7.5+", NOT "10+".
- **Talview:** June 2018 – May 2026. Grew from associate engineer to **Staff Software Engineer**. Fully remote, distributed global teams.
- **LocalityAI (Veerluit Pvt Ltd):** **June 2026 – Present**. Founder & Architect; went full-time founder June 2026 after leaving Talview (clean sequential, no overlap). (Some deleted pages mislabeled this "2023" / "2026" — use **June 2026 – Present**.)
- **Team leadership:** led/mentored a team of **7–10 engineers** for **~4+ years (since 2022)** while staying hands-on. No verified formal hiring/perf-management track record — don't over-claim that.
- **Cloud:** GCP (Google Cloud Run). NOT AWS/Azure.
- **Databases:** PostgreSQL (Neon), Firebase (+ pgvector, PostGIS). NOT MySQL, NOT MongoDB.
- **Observability:** Sentry, OpenTelemetry. NOT Datadog.
- **Backend:** Node.js (Express, Hono, Fastify), GraphQL (Hasura / Hasura DDN), Prisma, REST, microservices, JSON-RPC.
- **Auth:** OAuth2 / OIDC via WorkOS AuthKit (OAuth 2.1 resource server; JWT verify vs JWKS; issuer/audience/scope); also Firebase Auth, JWT / Hasura claims, RBAC.
- **Testing:** Jest, React Testing Library, Playwright, Cypress, Vitest, Maestro (mobile E2E).
- **Content:** Contentful / headless CMS (Delivery, Preview, GraphQL APIs).
- **Also confirmed:** SEO, Localization / i18n, fintech/payments (CreditSea consumer lending; Razorpay), product sense / UX (does scoping + UX before building).
- **Languages:** TypeScript, JavaScript (ES6+), SQL / PL·pgSQL, Kotlin (native Android modules). Legacy: jQuery / Backbone.js / Ember.js.

### Grounded metrics (reuse — do not invent new ones)
- 40% faster load times
- 60% reduction in server load
- 85%+ test coverage
- 70% fewer production bugs
- 35% improvement in development velocity (Ember→React migration)
- 60% improvement in team productivity
- ~30% faster feature delivery (reusable component/design-system libraries)
- 98% upload success rate (direct-to-S3 multipart with retries)
- 5,590 GitHub contributions in 2024 (highest in the organization)
- 10+ Cloud Run microservices
- 387-model Hasura DDN supergraph
- 240+ tests per MCP tool library

### Awards
Production Engineering Champion · Annual Champion · Engineering Champion (multiple, quarterly and annual).

---

## 3. Positioning / Taglines (used across past résumés)

Pick by target role; keep "| 8 Years" and real stack tokens.

- Full-Stack Developer | Front-End + Back-End · React · Node.js · TypeScript · PostgreSQL | 8 Years
- Senior Full-Stack Software Engineer | React · Node.js · TypeScript · GraphQL | 8 Years
- Full-Stack Developer & Tech Lead | React · Node.js · TypeScript | 100% Remote
- Founding Full-Stack Engineer | Node.js, TypeScript, React, React Native, PostgreSQL | 8 Years
- Senior Frontend Developer | React, TypeScript | 8 Years
- Frontend Lead / Frontend Engineering Lead | React · TypeScript · (Headless CMS / Team Leadership) | 8 Years
- Frontend Architect & Engineering Lead | Design Systems · Micro Frontends · Distributed Systems | 8 Years
- Staff Software Engineer, Frontend | React, TypeScript | 8 Years
- Staff / Founding Engineer | AI-Native Full-Stack & Platform Architect | 8 Years
- Frontend Engineering Lead (Mobile & Web) | React Native · React · TypeScript | 8 Years
- Lead React.js Developer / Senior React.js Developer / Front-End Lead | 8 Years
- Software Engineer — Hands-On Full-Stack & AI-Based Application Development
- Alternate title tokens used: Lead Frontend Engineer, UI Manager, Senior Reactjs Developer

---

## 4. Summary building blocks (by angle)

- **Full-stack / hands-on:** 8 years shipping production software end-to-end across front-end (React, TypeScript, React Native) and back-end (Node.js, REST/GraphQL, PostgreSQL); writes production code daily; comfortable in large, unfamiliar codebases.
- **Debugging / cross-stack:** methodical debugger who traces a request across browser → front-end state → API contracts → services → database → external integrations to find the real cause; diagnoses failures in application state, API contracts, auth, persistence, networking, and deployment.
- **Founder / zero-to-one:** founded Veerluit and solo-built LocalityAI idea→live product end-to-end (product, architecture, mobile, web, backend, infra); product-focused, takes ownership, thrives in ambiguity.
- **Frontend lead:** owns frontend architecture, design systems, coding/review standards across React/TypeScript products; led a fully remote team of 7–10 for 4+ years while coding alongside them; partnered with CTO on direction.
- **Frontend architect:** defines frontend architecture, engineering standards, testing strategy, CI/CD; evolves design systems; grounding in distributed systems (microservices, API design, BFF).
- **AI / code evaluation:** built a repeatable AI-assisted "software factory" (harnesses, custom skills, hooks, guards, review loops); routinely reviews AI-generated code for correctness, completeness, performance, security, maintainability.
- **Language/framework translation:** led the Ember.js → React migration — translating a full production build from one framework to another.
- **Mobile lead:** owns React Native apps (live on Play) incl. native Kotlin modules, release-track & native-build discipline, feature flags, staged rollouts, Play/App Store compliance.
- **Staff/platform:** architects end-to-end systems from React/RN front ends to GraphQL/microservice backends and AI/LLM platforms; owns full lifecycle (design, implementation, deployment, observability).
- **Affirm-style operational:** sets technical strategy, raises the bar via code-review/design standards, owns operations & availability (monitoring, alerting, on-call, triage, playbooks); force-multiplier; tech talks / technical writing.

---

## 5. Technical Skills — comprehensive superset (categorized)

**Languages:** TypeScript, JavaScript (ES6+), SQL / PL·pgSQL, HTML5, CSS3, Kotlin (native Android). Legacy: jQuery. *Comfortable reading & evaluating code in other languages.*

**Front-End:** React (19), React Native (bare RN CLI, 0.84), React Hooks, component lifecycle, Redux / Redux Toolkit, Redux-Saga, RTK Query, Context API, RxJS, RxDB, React Query, Apollo Client, React Navigation, Reanimated, React Router, Tailwind CSS, Shadcn/ui, Radix UI, Storybook, Chromatic, responsive & reusable UI, design systems. Legacy: Ember.js, Backbone.js.

**Rich-text / editors:** BlockNote, ProseMirror (note: old data misspells as "ProseMinor"), EditorJS — custom blocks & plugins, collaborative editing, JSON block format (survived the Ember→React rewrite), secure file upload & asset management.

**Back-End:** Node.js, Express, Hono, Fastify, GraphQL, Hasura, Hasura DDN, REST, JSON-RPC 2.0, graphql-ws (subscriptions), Prisma ORM, Lambda connectors, serverless functions, microservices, Backend-for-Frontend (BFF).

**Databases & data:** PostgreSQL (Neon), PostGIS (geospatial), pgvector, Firebase / Firebase Realtime, database triggers, Zod schema validation, multi-tenant data isolation (row-level), data modeling & migrations.

**Geospatial:** PostGIS distance / bounding-box / radius search, progressive-radius expansion (5→7→10→20 km), multi-provider geocoding with fallback (Nominatim → Google Maps → Mapbox), react-native-maps, native Android (Kotlin) geospatial modules.

**AI / LLM engineering:** Model Context Protocol (MCP), `@modelcontextprotocol/sdk`, Anthropic Claude (Opus 4.x) / `@anthropic-ai/sdk`, agentic tool-use, streaming SSE, RAG, OpenAI embeddings + pgvector, semantic caching, episodic memory, prompt versioning, PII guardrails, budget/cost control, human-in-the-loop (HITL) telemetry, A2UI (Generative UI, in progress).

**Architecture:** Micro-frontend (Module Federation on Rspack/Rsbuild), Nx monorepo (Nx Cloud, pnpm workspaces), microservices, multi-tenant, event-driven (Google Cloud Pub/Sub), component-based architecture, system design, distributed systems.

**APIs, Auth & Security:** REST / GraphQL / WebSocket / SSE, OAuth2 / OIDC (WorkOS AuthKit), Firebase Auth, JWT / Hasura claims, RBAC, XSS/CSRF mitigation, CSP, Helmet, rate limiting, HPP, input sanitization, secure token handling, secrets management.

**Real-time & media:** WebSocket, WebRTC, SSE, HLS streaming / video.js, Getstream.io, real-time subscriptions, AudioContext, tavus.io (AI video interviews).

**Performance & a11y:** code splitting, lazy loading, memoization, bundle analysis/optimization, caching strategies, performance profiling (browser DevTools), Core Web Vitals, WCAG 2.1+ (ARIA, semantic HTML, keyboard navigation), SEO.

**Cloud, DevOps & Observability:** GCP / Cloud Run, Docker, Google Cloud Pub/Sub, CI/CD, GitHub Actions, Git, Nx Cloud, Sentry, OpenTelemetry. Build: Vite, Webpack, Rspack, Rsbuild, Grunt (legacy).

**Testing:** Jest, React Testing Library, Playwright, Cypress, Vitest, Maestro (mobile E2E); unit / integration / E2E; test plans.

**Content & i18n:** Contentful / headless CMS (Delivery, Preview, GraphQL APIs), content modeling, content-driven UIs, SEO, Localization / i18n.

**Payments / domain:** Razorpay; fintech/payments; healthcare domain exposure via a multi-tenant clinic booking platform (secure handling of patient-style data, tenant isolation).

**AI-assisted development:** Claude Code, Cursor, Codex, Windsurf; agentic + manual code review; spec-based development; Architecture Decision Records (ADR).

**Leadership / process:** team leadership (7–10), mentorship & talent development, code-review & design standards (adopted across 3 teams), Agile/Scrum (sprint planning, backlog grooming, retrospectives), cross-functional collaboration (product, design, backend, QA, analytics, CS, sales), technical & execution planning, release management, feature flags, staged rollouts, technical writing / tech talks.

---

## 6. Experience bullets — LocalityAI (Founder & Architect, June 2026 – Present)

- Founded Veerluit and **solo-built** LocalityAI, an AI-native, multi-tenant marketplace SaaS — idea→live product end-to-end (product, architecture, mobile, web, backend, infra).
- Built the full stack: **React Native** app (live on Google Play) + **Module Federation** web super-app (Rsbuild) + **Node.js** (Express, Hono, Fastify) services.
- Designed a unified **Hasura DDN supergraph (387 models)** over **Neon PostgreSQL** with **Prisma** and strict per-tenant row-level isolation; exposes REST + GraphQL to all clients.
- Shipped **10+ containerized microservices** on Cloud Run: Firebase auth service + Hasura auth webhook, Razorpay payment service (Fastify), commission/payout engine (tiered calc, tax deductions, approval workflow), feature-flag/quota service (Pub/Sub eventing, Hasura pre-insert validation).
- Built an **MCP tool ecosystem** — reusable, Zod-validated tool libraries (**tenant: 16 tools inc. 8 geospatial; clinic: 13; ecommerce**) exposed to Claude / ChatGPT / Gemini with a shared Prisma data layer and **240+ tests per library**.
- Built an **MCP host-aggregator server** (Express + StreamableHTTPServerTransport, JSON-RPC 2.0 over HTTP/SSE) dynamically composing clinic/tenant/booking-wizard tools into one endpoint for any MCP client.
- Engineered an **agentic Claude chat server** (Hono) with a **47-tool** catalog, multi-step tool-use, streaming SSE, per-user isolation via Firebase JWT → Hasura.
- Production LLM stack: **RAG** with OpenAI embeddings over **pgvector**, semantic caching, episodic memory, prompt versioning, **PII guardrails**, budget/cost control, **HITL telemetry**.
- Cross-stack request tracing: browser → SSE → MCP tool layer → services → Hasura/Postgres → external geocoding APIs (Nominatim → Google → Mapbox fallback); **Zod at every tool boundary** so a hallucinated field is a typed rejection, not a bad query.
- **Geospatial discovery engine:** PostGIS radius / bounding-box / progressive-radius search + multi-provider geocoding fallback + rate limiting.
- Auth as **OAuth 2.1 resource server** (WorkOS AuthKit; JWT vs JWKS; issuer/audience/scope) + JWT/RBAC + secure **Razorpay** payments; tenant isolation enforced at row level, not in the prompt.
- Built an internal **"software factory"** — AI-assisted pipeline with harnesses, custom skills, hooks, guards, and review loops (Claude Code, Cursor) — to create, solve, review, and validate engineering tasks; reviews AI-generated code for correctness, completeness, performance, security, maintainability. (Blog: https://medium.com/@trdp30/closing-the-loop-7d2bfdb7180b)
- Clients: RN app (React 19, real-time graphql-ws subscriptions, native maps/geolocation, Firebase+Google auth, Reanimated, data-viz) + micro-frontend web super-app federating domain remotes (ecommerce, car care, payment, rental hub).
- Operate production with Sentry + OpenTelemetry, GitHub Actions CI/CD, feature flags, staged rollouts.
- Universal multi-tenant model: **46-type taxonomy** (9 roots + 37 subtypes: clinics, ecommerce, car care, rentals, parlors, dairy).

---

## 7. Experience bullets — Talview (Staff Software Engineer, June 2018 – May 2026)

- Developed and maintained **Talview's flagship product — its largest codebase**; built React/TypeScript products and Node.js REST/GraphQL APIs hands-on alongside the team.
- Led the **Ember.js → React micro-frontend migration** (Module Federation / Rspack, Nx monorepo) as an incremental **strangler** while the product kept shipping — hand-rolled the routing, shared-dependency, and state-boundary patterns teams still build on; kept both frameworks debuggable through coexistence (**+35% velocity**). *(This is also a full framework/stack "translation" story.)*
- Architected scalable frontend systems for thousands of concurrent users: **40% faster load** and **60% lower server load** via code splitting, lazy loading, caching, memoization, query optimization.
- Built **GraphQL backends** (Hasura DDN) + Node.js Lambda connectors for booking validation, queue calculation, multi-tenant isolation; Express.js auth services on Cloud Run.
- Designed **direct-to-S3 multipart uploads** with robust error handling + retries → **98% success rate**, reduced infra cost.
- Real-time **proctoring & monitoring**: WebRTC, HLS / video.js, WebSocket (+ Getstream.io chat) — low-latency monitoring of thousands of concurrent sessions.
- Built **content-driven UIs on headless CMS (Contentful)** via Delivery/Preview/GraphQL APIs; drove Core Web Vitals, SEO, WCAG 2.1+, localization / i18n.
- Built the **content creator** (BlockNote / ProseMirror / EditorJS; Google Docs/Notion-style, JSON block format that survived the migration) and a **Storybook component library** (Radix, Shadcn/ui, Chromatic visual regression) — **~30% faster feature delivery**.
- Built **Livy** — a RAG application on `@anthropic-ai/sdk` exposing retrieval + actions as MCP tools, so Claude answers grounded questions over live product data.
- Testing infra (Jest, RTL, Cypress) → **85%+ coverage**, **70% fewer production bugs** via GitHub Actions CI/CD.
- **Led a team of 7–10** for 4+ years; set coding & **code-review/design standards adopted across 3 teams**; partnered with the **CTO** on direction; **60% improvement in team productivity**; **5,590 GitHub contributions in 2024 (highest in org)**.
- Integrated AI/LLM dev tools (Cursor, Codex, Claude Code) → **40% faster delivery** while retaining quality via manual + agentic **review of AI-generated code**; introduced ADR / spec-based development.
- Security/a11y: XSS/CSRF mitigation, CSP, input sanitization, OAuth2/JWT, secure token handling, WCAG 2.1 across reusable libraries.
- Clean-record launch of a brand-new app: every scoped feature on time, zero blocker/high/medium-severity defects, no rollbacks/rework.
- Collaborated cross-functionally (product, backend, design, QA, analytics, CS, sales); Agile/Scrum.

---

## 8. Talview work projects (source: `src/data/projects.json` — kept in repo)

1. **Workflow Tool & Candidate Web Application V3** — React, TypeScript, GraphQL, Redux/Redux-Saga, Apollo, Hasura Subscriptions, Nx, Webpack, Sentry, Docker, GitHub Actions, tavus.io (AI video interviews), BlockNote/EditorJs, Jest/RTL. *Lead architecture→production, features, code review, deployment pipeline, backend integration, roadmap with product/CS.*
2. **Teserra Components Library** — React, TypeScript, Monorepo, Storybook, Chromatic, Tailwind, Shadcn/ui, Radix, BlockNote/ProseMirror, Cypress/Jest/RTL. *Lead architecture & setup; accessible components (ARIA, keyboard nav); visual regression.*
3. **Candidate Web Application V2** — React, TypeScript, Micro-frontend (Webpack Module Federation), RESTful API, Redux, Material UI, Webpack, Sentry, Docker, GHA. *Migrated legacy Ember.js code; runtime module sharing; perf.*
4. **Recruit Web Application & Candidate Web Application** — Ember.js, JavaScript, RESTful API, Semantic UI, Ember Data/Table/Calendar, EditorJs, Sentry, Docker, GHA. *Features, perf, structured refactor of legacy code, debugging, CS support.*
5. **Proview Live Proctor** — React, JavaScript, react-table, RESTful API, Semantic UI, WebRTC, WebSocket, Getstream.io, videojs, HLS, Webpack, Sentry, Docker, GHA. *Real-time proctoring dashboard; HLS live streaming; real-time chat.*
6. **Proview Client** — Backbone.js, JavaScript/jQuery, Grunt, RESTful API, React, Getstream.io, Sentry, Docker, GHA. *Event tracking & candidate-behavior monitoring; React chat-bot via browserify.*

---

## 9. Personal / selected projects

- **Jatayat — Real-Time Transportation Tracking** · React Native, GraphQL, Firebase, PostgreSQL, Native Android (Kotlin). Full-stack real-time vehicle/fleet tracking (iOS/Android), sub-second location updates; native Android Kotlin modules for high-performance geospatial calc with parallel batch processing (thread-pool executors), background location tracking, automatic permission management.
- **Appointment Booking System — Multi-Tenant Clinic Management** · React, Module Federation (Rsbuild), Hasura DDN, PostgreSQL, Node.js, Firebase. Real-time queue management via PostgreSQL triggers (auto position calc); GraphQL backend + Node.js Lambda connectors (booking validation, queue calc, multi-tenant isolation); Express.js auth on Cloud Run.
- **MCP host-aggregator server** · Express, JSON-RPC 2.0 / SSE — composes clinic/tenant/booking-wizard tool libraries into one endpoint; 240+ tests per library.
- **Generative UI MCP server** · Google A2UI protocol (in progress) — agent returns a live, interactive booking calendar instead of text.
- **Livy** (Talview) · RAG on `@anthropic-ai/sdk`, actions/retrieval as MCP tools.
- **Proview Live Proctor** · real-time monitoring dashboard (WebRTC, WebSocket, HLS/video.js).

---

## 10. Decision narratives (for senior résumés & interviews — from the Portfolio page)

**LocalityAI — agentic booking & discovery surface:**
- *Decided:* stream every tool step to the UI over SSE (visible progress, not a hung spinner — an architectural, not retrofitted, UX call); Zod at every tool boundary (hallucinated field → typed rejection the model can recover from, not a bad query hitting Postgres); progressive search radius (5→7→10→20 km) with geocoding fallback (empty result set is the worst agent outcome).
- *Turned down:* proprietary per-vendor function-calling (MCP made the tool layer the product, the chat client a detail); a monolithic tool server (chose domain-scoped libraries composed at the host layer); prompt-based guardrails ("a commit gate the model satisfied by emitting the approval phrase without doing the review" — anything checking for the appearance of compliance isn't a guardrail).
- *Would change:* design the tool taxonomy/boundaries up front — at 47 tools the model started confidently picking plausible-but-wrong ones; model-selection accuracy degrades before you run out of tools.

**Talview — Ember.js → React micro-frontend:**
- *Decided:* incremental strangler on Module Federation (Rspack) in an Nx monorepo so Ember and React ran side by side; hand-rolled routing, shared-dependency, and state-boundary patterns (nothing off-the-shelf handled the coexistence).
- *Turned down:* a big-bang rewrite (keep shipping; a rewrite trades a known bottleneck for an unbounded one); sharing state via globals — boundaries became explicit contracts, which kept the coexistence debuggable.
- *Would change:* lock the shared-dependency contract into one versioned package before the first remote shipped.

---

## 11. Role-angle playbook (which base + emphasis per JD type)

- **Full-stack IC / contract:** base = Full-Stack page. Emphasize cross-stack debugging/tracing, unfamiliar codebases, multiple languages, end-to-end delivery.
- **AI training / code evaluation:** add "software factory" + AI-code-review (5 criteria) + framework/stack translation (Ember→React).
- **Senior/Lead Front-End:** base = Senior FE / Lead page. Emphasize design systems, Core Web Vitals, WCAG, SEO, i18n, Contentful, state management, team leadership.
- **Frontend architect:** emphasize architecture/standards, micro-frontends, BFF, distributed systems, security/observability, hiring/roadmap.
- **Founding engineer / zero-to-one:** emphasize solo end-to-end build, marketplace (discovery/booking/commissions), payments, product ownership, ambiguity.
- **Mobile lead:** emphasize React Native on Play, native Kotlin modules, release-track discipline, feature flags, staged rollouts, store compliance, Maestro.
- **Staff/platform/AI:** emphasize MCP ecosystem, agentic LLM server, 387-model supergraph, 10+ services, geospatial, multi-tenant taxonomy.

---

## 12. DO-NOT-claim — unverified / keyword-stuffing

These appeared in some deleted résumés but are **not grounded**. Do not reuse as fact.

- **"30% user engagement boost" / "30% growth in user engagement"** (App, FAANG, JJM) — not a verified metric.
- **"50% reduction in architectural inconsistencies"** (FAANG ADR bullet) — unverified.
- **NestJS** (SrFullStack) — keyword only; no real experience.
- **MongoDB** (SrFullStack, JJM) — not used. Real DBs: PostgreSQL, Firebase.
- **MySQL** (JJM) — not used.
- **Kubernetes** (SrFullStack, GE "working exposure") — not grounded.
- **GE Healthcare "Working Exposure (JD desired)" block** — WebAssembly/Wasm, Qt/C++, C#, Kubernetes, AWS, IaC, DICOM/HL7/FHIR, Angular — explicitly aspirational/JD-matching, **not** actual experience.
- **"7.5+ years"** — outdated; it's **8 years**.
- **LocalityAI start "2023"** (GE page) — wrong; use **June 2026 – Present**.
- **Material UI / styled-components / Semantic UI** as current skills — Material UI/Semantic UI appear only in legacy Talview projects (V2, Ember apps); not a current preference. Not a current stack claim.
- Spelling: it's **ProseMirror**, not "ProseMinor" (typo carried in old `projects.json` and some pages).
- Avoid "event-driven architecture" as a headline claim beyond the concrete Cloud Pub/Sub usage; no broad Web3/Snowflake/Next.js/SSR-SSG-ISR/Vercel experience (deliberately excluded).

---

*Sources: the 23 résumé pages removed in the consolidation (recoverable from git
history), `src/data/projects.json`, and the `resume-grounded-facts` agent memory.
Kept canonical pages: `FullStackResume.tsx`, `SeniorFrontendResume.tsx`,
`TechLeadResume.tsx`.*
