# DashStack Infotech website: build plan

Look and tokens: [DESIGN.md](DESIGN.md), [tokens.css](tokens.css).

## Goal

A fast, phone-first site where people who see a DashStack reel on Instagram can find that automation, understand what it does in their own language, and message on WhatsApp in one tap.

## Languages

English, Hindi, Gujarati. Every page exists in all three.

- URLs: `/` (Gujarati, default), `/hi/`, `/en/`. For example `/en/automations/gym-automation/`.
- Language switch in the header keeps you on the same page in the other language.
- First visit: English by default; a small one-time banner offers Hindi or Gujarati if the browser language is `hi` or `gu`. The choice is remembered.
- `hreflang` tags on every page so Google shows the right language.
- Hindi and Gujarati copy should be checked by a native speaker before launch (machine-quality translation reads badly to customers).

## Pages

| Page | URL | What's on it |
|---|---|---|
| Home | `/` | Hero (headline, WhatsApp button, chat mockup), marquee of automation names, featured automations grid, how it works (3 steps: tell us, we set it up, it runs), who it's for (gyms, shops, clinics, coaching), reels strip linking to Instagram, contact band, footer |
| All automations | `/automations/` | Filter chips by category and industry, grid of automation cards |
| Automation detail | `/automations/[slug]/` | Title and one-line outcome, category stickers, chat or flow mockup, the problem it solves, how it works (numbered steps), features, who it's for, what you need (WhatsApp Business number, Google Sheet, etc.), reel embed or poster linking to Instagram, FAQ, related automations, sticky "Ask on WhatsApp about this" button |
| Contact | `/contact/` | WhatsApp, call, Instagram as three big buttons; optional short form that opens WhatsApp with the message filled in (no backend needed) |
| Legal | `/privacy/`, `/terms/` | Plain text pages |
| 404 | | Friendly not-found with links back |

## Contact everywhere

| Channel | Link |
|---|---|
| WhatsApp | `https://wa.me/918153916802?text=...` |
| Phone | `tel:+918153916802` (number also shown as text: +91 81539 16802) |
| Instagram | https://www.instagram.com/dashstack_infotech/ |

- On a detail page the WhatsApp message is filled in with the automation and language, e.g. "Hi DashStack, I want to know about Gym Automation." in the chosen language.
- On phones, a bottom dock with WhatsApp, Call and Instagram stays visible.

## Automations (content model)

All automations live in one file, `src/data/automations.ts`. Each entry has a slug, category, icon, colour, optional reel poster, and the text in all three languages (title, one-line outcome, intro, problem, steps, features, industries, what you need, an optional caveat, FAQ and an example chat). To add one, copy an entry and fill it in; the card, the detail page and the footer link appear in all three languages.

Built so far: **WhatsApp AI Agent** and **Gym Automation**, written from your two reels.

## Tech

- **Astro** (static site): fast on cheap phones and mobile data, built-in i18n routing, content collections for the automation files, good SEO. No server or database needed.
- **Plain CSS with `tokens.css`** (Tailwind optional; tokens map 1:1 to a Tailwind theme if you prefer it).
- **Lucide** icons, **Google Fonts** (Baloo 2, Baloo Bhai 2, Hind, Hind Vadodara, Kalam), self-hosted at build for speed.
- **Hosting**: Vercel or Netlify free tier, with your domain.
- Analytics (optional): Plausible or Google Analytics, counting WhatsApp/call/Instagram clicks per automation.

## SEO and sharing

- Title and description per page per language.
- Open Graph image per automation (generated from the title and sticker colours) so WhatsApp and Instagram link previews look good.
- `sitemap.xml` with all three languages, `robots.txt`, LocalBusiness structured data with the phone number.

## Quality checks before launch

- Works at 360px wide with no sideways scroll; tap targets 44px or more.
- Lighthouse 90+ on mobile for speed, accessibility and SEO.
- Text contrast 4.5:1 in light and dark.
- Every page checked in all three languages (long Gujarati words must not overflow buttons).

## Build order

1. Project setup: Astro, tokens, fonts, layout, header with language switch, footer, mobile dock.
2. Automation content model and the two first automations in three languages.
3. Automation detail page template.
4. All automations page with filters.
5. Home page.
6. Contact, legal, 404, SEO, sitemap.
7. Review on real phones, then deploy.

## Decisions for you

1. **Automation list**: names and details for each one (you said you'll send these).
2. **Domain**: which domain will the site use?
3. **Logo files**: an SVG of the DashStack logo, and a white version for the dark footer.
4. **Translation**: will someone check the Hindi and Gujarati text, or should I write it and you review?
5. **Pricing**: show prices on detail pages, or "Ask on WhatsApp" only?
6. **Dark mode**: tokens support it; keep it (follows the phone's setting) or light only?
