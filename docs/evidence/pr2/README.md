# Evidence for PR #2 (brand kit v1 rebuild), 2026-12-09

Screenshots (refreshed after Ethan's 12/9 afternoon changes: carousel hero, quieter palette, rating removed) of the production build served locally (`next build` + `next start`), identical code to the Vercel preview, which was behind Vercel Authentication at the time.

- `desktop-1440-*.jpg`: full page at 1440px wide, top to bottom.
- `phone-390-*.jpg`: full page at a true 390px viewport (rendered inside a 390px iframe, since headless Chrome will not open a window narrower than about 500px).

Lighthouse mobile (simulated throttling), live site vs this build served locally:

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Live spruceresidential.com, 2026-12-09 | 87 | 87 | 79 | 100 |
| This branch, local production build | 97 | 95 | 79 | 100 |

Best practices is held at 79 by the AppFolio listings iframe (third-party cookies), same on both. The accessibility gap on this build was the seaspray/sand text contrast and two accessible-name nits, fixed in the next commit.
