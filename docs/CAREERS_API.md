# Careers API (undash-cop.com)

Public careers pages on undash-cop.com load job listings and submit applications to **eup-suite**, not the legacy Cloudflare Worker.

## Canonical integration doc

Full contract, field mapping, env vars, and deploy checklist:

**[eup-suite/docs/recruitment-website-integration.md](https://github.com/undash-cop/eup-suite/blob/main/docs/recruitment-website-integration.md)**

## Quick reference

| Env | Production value |
|-----|------------------|
| `VITE_RECRUITMENT_API_BASE` | `https://app.undash-cop.com/api/v1/recruitment/public` |

| Page | Data source |
|------|-------------|
| `/careers` | `GET {base}/jobs/` |
| `/job/:slug` | `GET {base}/jobs/{slug}/` |
| `/apply/:slug` | `POST {base}/applications/` |
| `/send-resume` | `POST {base}/general-applications/` |

Dev fallback: set `VITE_USE_STATIC_JOBS=true` to use `src/data/jobOpeningsData.js`.

Implementation: `src/services/recruitmentApi.ts`, `src/config/api.ts`.
