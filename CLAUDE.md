# Inquisatile
Hobby discovery and comparison website. Tagline: "Find something worth exploring."
Vision: help people discover what they didn't know they wanted.
Feel: premium digital magazine. Spacious, image-led, minimal, welcoming.
Never a cluttered e-commerce or affiliate-style site. No intrusive ads.

## Stack (do not add anything beyond this without asking)
- Next.js (App Router), TypeScript, Tailwind CSS
- Content in local TypeScript data files. No database, CMS or auth yet.
- Deploy target: Vercel
- Structure: src/app, src/components/{layout,navigation,discovery,comparison,categories,content,common}, src/data, src/lib, src/types

## Design system
- Colors: Deep Charcoal #171A25, Warm Ivory #F5F3EE, Sage Green #829B83, Muted Amber #D9A66B, White #FFFFFF
- Fonts via next/font: Manrope (headings), Inter (body)
- Generous spacing, large clear typography, readable contrast

## Rules
- Mobile first, fully responsive
- Semantic HTML, keyboard navigation, visible focus states, alt text
- Use next/image and handle missing images gracefully
- Unique page title and meta description per page
- Components must read content from src/data only, so a database can replace it later
- Keep code typed, clean and componentized
- Before saying a step is done, run the type check, lint and build and fix any errors

## Out of scope for now
Accounts, reviews, payments, forums, price scraping, AI features, mobile apps.
