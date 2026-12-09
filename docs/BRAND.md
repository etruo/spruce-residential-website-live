# Brand on the site

Source: Spruce Residential Brand Kit v1.0, October 2026 (pages 12-15), and Ethan's rulings of 2026-12-09.

## Colors (tailwind names)

| Name | Hex | Where the site uses it |
|---|---|---|
| cream | #E9E2D0 | page ground, hero, contact, testimonials band |
| spruce | #35420A | buttons, logo on light, card outlines |
| earth | #797D42 | sparingly (scrollbar, hairlines) |
| highlight | #DAFEA4 | button text on spruce, nav pill |
| seaspray | #88B7C1 | squiggle underline, small accents only |
| bark | #935210 | text on sand, eyebrows, accent word in headlines |
| sand | #FFE9C0 | Available homes band, panels, form fields, tiles, quote cards |
| forest | #162802 | body text, nav, footer |
| mahogany | #351A00 | headings, Owners band |

## Approved pairings (background / text)

cream / forest · earth / highlight · seaspray / sand · spruce / highlight · sand / bark · mahogany / sand

Ethan's rule on top of the kit: reading content sits on cream with forest text and mahogany headings; panels are sand with bark. Green is for the logo, buttons and the one Why Spruce band, where body text is cream and only titles are highlight. Never highlight body text on green.

Contrast, measured 2026-12-09 (WCAG needs 4.5:1 for body text, 3:1 for large): forest on cream 12.1, cream on spruce 8.4, highlight on spruce 9.7, bark on sand 5.1, sand on bark 5.1, sand on mahogany 13.6, forest on seaspray 7.2. **Sand on seaspray is 1.84 and fails for any text**, so seaspray bands use forest body text and mahogany headings; sand on seaspray is for marks and icons only. Highlight on earth is 3.9, large text only.

## Type

Basic Sans. Headline semibold, subheadline regular ALL CAPS, body regular. Line height 1:1 on headlines, letter spacing 0 everywhere.

Until the Adobe Fonts kit ID arrives the site loads Figtree 400/600 through `next/font` in `app/layout.js` and exposes it as `--font-brand`. The swap is one change in that file.

## Logo

The monogram is SVG paths from the kit. The words "Spruce Residential" are live text in the site font (`components/Logo.js`), never the designer's SVG text, which depends on Basic Sans being installed and breaks without it. Favicon and apple icon are the monogram alone.

## Icons

`components/icons/` holds the kit's fifteen filled icons as React components with `currentColor` fills. Use these before any generic icon library.

## Band order on the home page

full-screen photo carousel hero · cream Why Spruce (spruce-outlined cards) · sand Available homes · cream What residents say (sand cards) · cream Resident tools (sand tiles) · mahogany For owners, the one dark band · cream About + Contact · forest footer. Ethan 12/9 pm: the earlier spruce / bark / seaspray band sequence read as loud; the page is now cream and sand with one dark band, green only on buttons and the logo, seaspray only on the squiggle.
