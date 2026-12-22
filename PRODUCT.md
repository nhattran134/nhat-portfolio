# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: companies that need CI/CD, cloud infrastructure or release management work done, typically an engineering lead or CTO weighing whether to bring in an outside platform engineer. They arrive with a concrete problem (slow or fragile pipelines, a messy multi-account cloud, manual releases) and want evidence that Nathan has solved it before.

Secondary: hiring managers and recruiters evaluating him for senior platform engineering or release management roles.

## Product Purpose
Personal portfolio and blog for Nathan Tran, Senior Platform Engineer and Release Manager, who also designs governed AI agent platforms. Success is a qualified consulting inquiry through the contact form; a job conversation is the secondary success.

## Positioning
A platform engineer who also owns the release process: pipeline architecture, cloud landing zones and release coordination (CAB, environment promotion, rollback) from one person, proven on enterprise work at Datum Consulting and FPT Software. Since late 2026 this extends to AI agent platforms: agents, tools and model calls run behind gateways that check identity outside the model, the same gate-and-approval discipline he applies to releases. From 2026-12-22 the home page leads with AI agent platforms, and the CI/CD and release work stands behind it as proof.

## Operating Context
- Visitors usually arrive from LinkedIn (linkedin.com/in/nathantr), GitHub (github.com/nhattran134) or a direct link to nathantr.com.
- Content is edited through Decap CMS at `/admin` (Netlify Identity + git-gateway, branch `main`): blog posts, projects and testimonials are Markdown collections.
- The contact form is a Netlify Form with a honeypot field; subjects are Job Opportunity, Consulting, Collaboration and Other.

## Capabilities and Constraints
- Astro static site (`output: 'static'`), deployed on Netlify, sitemap via `@astrojs/sitemap`.
- Content collections and their schemas in `src/content.config.ts` must keep working with the CMS config in `public/admin/config.yml`.
- Routes: `/`, `/blog`, `/blog/[id]`, `/projects/[id]`.

## Brand Commitments
- Public name: **Nathan Tran**. Domain nathantr.com.
- Title: Senior Platform Engineer & Release Manager.

## Evidence on Hand
- Nine project write-ups in `src/content/projects/`: .NET monorepo pipeline, Terraform pipeline, Java Maven pipeline, AWS landing zone and FinOps, AWS cost dashboard, governed AI agent platform, agent platform blueprint, credential issuer, cloud dev boxes. Facts last checked against the source repositories on 2026-12-22:
  - .NET: 35 versioned components, 13 reusable workflows, 32 actions. He wrote almost all of it. Say "promotion path to production", not "in production", until he confirms a production release.
  - Terraform: AWS and Azure only. A Google Cloud workflow exists only as a December 2025 test package, not in the shared blueprint, so do not claim it.
  - Java: he wrote most of the GitHub Actions pipeline; the GitLab one is a team blueprint where he added the scan before the push, the signing and the evidence check.
  - Cost dashboard and credential issuer: designed and built by him.
  - Cloud dev boxes: his design and most of the build; non-production, two engineers. Claim only the isolation the project page lists.
- Experience: Datum Consulting (Oct 2024 to present), FPT Software (2020 to 2024), in `src/components/Sections.astro`.
- Stats, sourced from his CV per the April spec: 5+ years, 35 .NET components in one monorepo (the CV-era "35+ pipelines" counted these), 3 cloud platforms. The home page has no figures row, at his request. Certifications on the site, chosen by the owner on 2026-12-22 from their badge page: AWS Solutions Architect Professional, AWS DevOps Engineer Professional, CKA, PSM II, Google Cloud Professional Cloud DevOps Engineer. Not shown: AWS Developer Associate, MongoDB.
- AI agent platform work (Oct to Nov 2026, client unnamed on the site), from his own design artifacts:
  - Governed AI agent platform on Amazon EKS: kagent agents in Agent Substrate sandboxes, agentgateway in front of 18 MCP tool servers (keep the count off the site: he finds it weak) with JWT checks and per-namespace authorization, LiteLLM as the single model gateway with a Presidio PII guardrail (the site shows his design: agentgateway first for model calls too, then LiteLLM), Bedrock over PrivateLink, Entra ID sign-in, Langfuse tracing. **Role: he designed it; the team built and rolled it out.**
  - Agent platform blueprint (reference architecture, not yet built; on the site call it a reference design and leave "not yet built" out, at his request): coding agents across GitHub, GitLab and Azure DevOps in per-task gVisor/Kata sandboxes that land changes only through pull requests and a merge queue; user-facing agents acting with the signed-in user's permissions; read-only scheduled DevOps agents; per-pull-request test environments with Argo CD.
  - Sandbox decision: Agent Substrate vs NVIDIA OpenShell for a client's knowledge-base agent (to become a blog post).
  - Never publish client names, cluster names or internal identifiers from these artifacts.
- New service: AI agent platform engineering. Title stays Senior Platform Engineer & Release Manager.
- Two blog posts.
- **No real testimonials.** The two files in `src/content/testimonials/` are unattributed placeholders: keep the collection, but don't show the section until real, attributed quotes exist. Never invent clients, quotes, logos or metrics.

## Product Principles
1. Consulting buyers first: every section should help an engineering lead decide to get in touch.
2. Proof over claims: show the actual pipeline and infrastructure work, not adjectives.
3. Only real evidence: nothing fabricated, nothing placeholder shown as genuine.
4. Content stays CMS-editable: design around the collections rather than hard-coding content into layouts.
