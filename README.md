# BetterAnao — Municipality of Anao, Tarlac Civic Portal

An open, zero-framework, volunteer-built civic portal for the **Municipality of Anao, Tarlac** — *"The Ylang-Ylang Capital of Tarlac"* (Central Luzon / Region III · ZIP `2310` · PSGC `0306901000` · 18 Official Barangays).

- **Live Domain:** [anao.bettertarlac.org](https://anao.bettertarlac.org)
- **Official LGU Website:** [anaotarlac.gov.ph](https://www.anaotarlac.gov.ph)
- **Official LGU Facebook:** [facebook.com/anaotarlac](https://www.facebook.com/anaotarlac)
- **Cost to the People of Anao, Tarlac:** **₱0**

## Key Features

- **Verified Municipal Data Only (`AGENTS.md` Rule #4):** Built exclusively from PSA 2024 & 2020 Censuses (`12,865` residents across 18 barangays), COMELEC May 12, 2025 results (`8,620` registered voters), DOF/BLGF CY 2024 fiscal accounts (`4th Municipal Income Class` under RA 11964 / DOF DO 074-2024, issued November 5, 2024, effective January 1, 2025; `₱106.8M` revenue), DPWH Tarlac 1st DEO contracts, DepEd SDO Tarlac Province, PNP, MDRRMO, Anao RHU, AWSS/MEMO, and TARELCO I.
- **Interactive 18-Barangay Voronoi SVG Map & GIS Directory:** Clipped to Anao's verified OpenStreetMap municipal boundary with 37 categorized POIs and 6 verified landmark showcases.
- **Live Weather, Windy Typhoon Radar & Emergency Hotlines:** Centered on `15.7303° N, 120.6264° E` with offline-ready PWA emergency fallback (`offline.html`, `sw.js`).
- **Multilingual & Accessible:** Instant `EN / FIL / ILO` language switcher, `Ctrl+K` global search modal, floating accessibility toolbar, and passive Web Crypto SHA-256 anti-bot shield.
- **Strict Static Security:** Clean URLs, strict CSP (no `'unsafe-inline'` in `script-src`), HSTS, COOP, `X-Frame-Options: DENY`, and automated PR Quality Gate.

## Scripts & Verification

```bash
# Run automated security, syntax, JSON, and disambiguation quality gate
node scripts/verify-pr-gate.js

# Regenerate original BetterAnao geometric ylang-ylang emblem & favicons
node scripts/generate_anao_logo.js

# Refresh verified Anao, Tarlac Google News RSS headlines
node scripts/sync-anao-news.js

# Sync canonical domain, sitemap.xml, and robots.txt
node scripts/sync-seo-domain.js https://anao.bettertarlac.org
```
