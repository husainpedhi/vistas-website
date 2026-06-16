
## Goal

Pivot all copy on the existing site from "AI consulting for financial institutions" to "Vistas Research Catalyst — institutional-grade crypto intelligence (Bloomberg Terminal for crypto)." No visual, layout, component, color, font, or animation changes. Text and icon-label swaps only.

## Scope

Content-only edits across the marketing surface. No new components, no new routes, no design tokens, no backend changes. Team section untouched per request. The `/consulting` page is reframed (not removed) since it's still linked from the nav and footer.

## Files to update

### Global / meta
- `index.html` — `<title>`, meta description, OG title/description.
- `src/pages/Index.tsx` — Helmet title, description, keywords, OG tags.

### Homepage sections
- `src/components/HeroSection.tsx`
  - Badge: "Institutional Crypto Intelligence Platform"
  - H1: "The Future of Crypto Research is **Unified**"
  - Sub: one-workbench framing — consolidating CoinGecko, Glassnode, DefiLlama, Binance, Coinglass, sentiment dashboards into a single analyst workbench.
  - Stats: keep "4+" → "6+ Data Sources"; keep "Gen-Z Founded"; "Chicago" / "& Jaipur" unchanged; "24/7 AI Support" → "Real-Time Data".
  - CTAs unchanged structurally ("Request Access", "Watch Demo").

- `src/components/AboutSection.tsx` — keep 3-pillar card structure, rewrite:
  - Who We Are — crypto-native research platform out of Chicago & Jaipur, Gen-Z founders, institutional focus.
  - What We Do — unify fragmented crypto data into one analyst workbench.
  - Why We're Different — the workflow is the moat: templates, NL-to-SQL, shareable reports.
  - Differentiator chips: "Institutional Grade", "Real-Time Data", "Unified Workflow".
  - Section H2: "The Future of Crypto Research is **Unified**".

- `src/components/ConsultingSection.tsx` — reframe as **Onboarding / Workflow Integration** for crypto research teams, same 4-card grid:
  - Section eyebrow: "Onboarding" (keep id="consulting" so anchors still work).
  - H2: "Standardize Your **Crypto Research Workflow**".
  - 4 capabilities: Research Workflow Audit, Template Library Setup, Data Source Unification, Team Enablement & Rollout.
  - CTA unchanged ("Explore Our Services" → /consulting).

- `src/components/TransformationFramework.tsx` — keep 4 phase cards & week badges, rewrite content as the crypto research team onboarding journey:
  - Eyebrow: "Our Methodology". H2: "The Vistas **Research Onboarding Framework**".
  - W1–3 Discovery & Data Audit; W4–6 Workbench Configuration; W7–9 Template & Workflow Build-out; W10–12 Rollout & Optimization.
  - Assurance chips: Institutional-Grade Security / Full Auditability / Human Oversight (keep).

- `src/components/ProductsSection.tsx` — restructure cards while keeping the 2x2 grid layout and gradient styling. Star product first with badge "Available", others "Coming Soon":
  1. **Vistas Research Catalyst — Analyst Workbench** (Available): unified terminal; features: Real-time market & derivatives, DeFi/on-chain analytics, Sentiment intelligence, NL-to-SQL queries, Analysis templates, Shareable branded reports.
  2. **Derivatives Intelligence Module** (Coming Soon): funding rates, OI, liquidations, options flow.
  3. **On-Chain Signals Module** (Coming Soon): wallet tracking, protocol flows, smart-money detection.
  4. **Research Report Studio** (Coming Soon): branded, shareable institutional reports.
  - Section H2: "Purpose-Built for **Crypto Analysts**". CTA: "Request Early Access".

- `src/components/ServicesSection.tsx` — keep 2x2 grid + icons, rewrite around platform reliability:
  - H2: "Enterprise-Grade **Data Infrastructure & Support**".
  - Cards: Real-Time Data Ingestion / Workbench Deployment & Onboarding / Data Quality & Freshness Monitoring / 24/7 Platform Support.

- `src/components/IntegrationsSection.tsx` — keep carousel mechanics; swap the `integrations` array to crypto sources using `https://cdn.simpleicons.org/<slug>/<hex>` so we don't add image assets:
  - CoinGecko, Binance, DefiLlama (text logo via simpleicons if available, else label-only card), Glassnode, Coinglass, Dune, Etherscan, Chainlink. Any not on simpleicons render as styled text labels using the existing card chrome (fallback: render the `name` as text inside the same card if `logo` is empty).
  - Section H2: "Seamlessly Connects With Your **Crypto Data Stack**".
  - Footer line: "Real-time ingestion • Institutional-grade pipelines • Unified schema".

- `src/components/SecuritySection.tsx` — rewrite copy only:
  - H2 kept; intro reframed around data integrity and institutional trust for crypto research.
  - 4 feature cards: Institutional-Grade Security / Data Integrity / Cloud-Native Infrastructure / SOC 2-Ready Controls.

- `src/components/AdvisorySection.tsx` — keep credential cards & quote layout; reword to "advisors with crypto, capital markets, and data-infrastructure backgrounds." Replace the company list with crypto/finance-credible names only if explicitly safe — for now keep current names (CME Group, Nomura, Reliance Industries) as advisor backgrounds since those are factual to the team; rewrite the surrounding copy to fit the new positioning. Quote rewritten to reference crypto research and institutional rigor.

- `src/components/CTASection.tsx` — H2: "Ready to Unify Your **Crypto Research**?"; sub rewritten; buttons unchanged ("Request Access" / "Contact Us").

- `src/components/Footer.tsx` — tagline rewritten ("Institutional-grade crypto intelligence. One workbench, every data source."). Link labels: "AI Agents" → "Workbench"; "Consulting" → "Onboarding". Locations kept.

- `src/components/Navbar.tsx` — relabel "Consulting" → "Onboarding" (route still `/consulting`). Other items unchanged.

### Secondary page
- `src/pages/Consulting.tsx` — rewrite Helmet, hero, DAM framework, services grid, case studies, and CTA copy to be about onboarding crypto research teams and unifying their data stack. Keep all section structure and components. Case-study metrics rewritten to crypto-research outcomes (e.g., "6 dashboards → 1 workbench", "70% faster research cycles"). Keep the page route and the embedded `TransformationFramework`.

### Not touched
- `src/components/TeamSection.tsx` (per request).
- `src/components/AgentsSection.tsx` (not rendered on Index — leave alone).
- All `ui/*`, hooks, animation, styling, assets, supabase, edge functions.

## Tone & guardrails

- Institutional, credible, targeted at crypto analysts, trading firms, and funds — not retail.
- No emojis, no buzzwords, no exaggerated metrics.
- Preserve every `id="..."` anchor (`#about`, `#consulting`, `#products`, `#services`, `#integrations`, `#team`) so navbar/footer links keep working.
- Preserve every component import, prop, and JSX structure. Only string literals and the `integrations` data array change.

## Out of scope (call out)

- No new images/logos added — IntegrationsSection will reuse the existing `simpleicons` CDN pattern and fall back to text labels for sources without a logo, keeping the card chrome identical.
- Email/edge-function copy in `supabase/functions/send-application` not changed (internal email template — not user-facing marketing).
