# Evidence for PR #2 (brand kit v1 rebuild), 2026-12-09

Full-page captures of the production build served locally (`next build` + `next start`), identical code to the Vercel preview, which was behind Vercel Authentication at the time. Captured through Chrome's debugging port with real time and device emulation (`home-390` and `owners-390` are a true 390px phone viewport).

- `home-1440-*.jpg`, `home-390-*.jpg`: the home page, top to bottom.
- `owners-1440-*.jpg`, `owners-390-*.jpg`: the /owners page.

Lighthouse mobile (simulated throttling), live site vs this build served locally:

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Live spruceresidential.com, 2026-12-09 | 87 | 87 | 79 | 100 |
| This branch, final local build | see PR | see PR | 79 | 100 |

Best practices is held at 79 on both by the AppFolio listings iframe (third-party cookies).
