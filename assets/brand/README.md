# Sign. brand kit

Sign. is Exodus IT's e-signature product: a white-labeled, self-hosted Documenso at https://sign.ehg.llc.
Everything here is built from the Exodus IT design system (2026-07-19 color lock). Every SVG has its text outlined, so it renders without fonts.

## Locked strings
- Product name: "Sign." (with the period). In Bebas Neue it reads SIGN.; the period is the Bebas period glyph, a square, in exodus-blue.
- Footer line, every screen and email: "Secure e-signature by Exodus IT · An Exodus Holdings Group company"
- Link preview title: "Sign. by Exodus IT"
- Contact on signer-facing pieces: it@ehg.llc · (585) 5-EXODUS. Never the 310 number.

## Files
- logos/ — wordmark light (ink on light paper), dark (warm ink on navy), dark-black (on black paper); lockups with "Secure e-signature / by Exodus IT"; PNG fallbacks at 3-4x.
- icons/ — app icon (navy, maskable-safe: the S. sits inside the 80% safe circle), favicon.ico (16/32/48), favicon-16.png (drawn on the pixel grid), favicon-32.png, apple-touch-icon.png (180), icon-192/512, maskable 192/512, site.webmanifest, head-tags.html.
- email/ — header 600 x 104 on white. Send the 1200 PNG at width="600"; mail clients block SVG.
- link-preview/ — Open Graph image 1200 x 630.
- tokens/ — sign-tokens.css (Tailwind/shadcn HSL channels, light + dark, Documenso field and widget variables included), tailwind.sign.config.js.

## Rules
- Corners are square: --radius 0. Platforms that round the app icon do it themselves.
- Clear space around the wordmark: half its cap height on every side. Smallest wordmark: 12px cap height on screen; below that use the S. icon.
- Never recolor the period, add a second accent, set the wordmark in another face, or place an EHG logo beside it; the endorsement is the footer line.
