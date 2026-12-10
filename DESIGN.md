# DashStack Infotech: design system

Website for DashStack's automations (WhatsApp AI agent, gym automation and more), in English, Hindi and Gujarati, phone first.

## Direction: "sticker notebook", DashStack colours

The look borrows the *design language* of onlyvibecoding.in, the site you pointed to: a warm paper background, ink-black text, thick ink outlines, hard offset shadows (no blur), pill shapes, small handwritten notes, and stickers that look stuck on the page. It is not a clone. Their clay and pastel palette, mascot, logo, copy and section structure are not used.

What makes it DashStack's own:

- **Colour comes from the DashStack logo.** The four pill colours (orange, pink, blue, yellow) become the sticker colours. The logo is already pills, so it fits the pill-and-sticker style naturally.
- **One type family across all three scripts.** Baloo 2 (Latin + Devanagari) and Baloo Bhai 2 (Latin + Gujarati) are the same design, so a heading looks the same in English, Hindi and Gujarati. The reference site's font (Bricolage Grotesque) has no Hindi or Gujarati letters, so it would break two of the three languages.
- **The picture is the product.** The hero and detail pages show drawn phone/WhatsApp chat mockups and reel posters, not stock photos.

Why this direction: the audience is small-business owners in Gujarat (gyms, shops, clinics) who come from Instagram reels. Friendly, handmade and bold feels approachable to them and matches the cartoon style of the reels. A corporate blue SaaS look would feel distant.

> Not based on real-site comparisons: the UXKIN library isn't connected in this session, so the only reference studied was onlyvibecoding.in (inspected live: colours, fonts, cards, detail page) plus your existing brand files in `gym-automation-reel/brand/`.

---

## Colour

All colours are in [`tokens.css`](tokens.css). Pages use the names, never raw hex.

### Neutrals

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#F4F1EA` | `#141317` | Page background |
| `--card` | `#FBFAF6` | `#1F1E24` | Cards, panels, inputs |
| `--ink` | `#17161A` | `#F4F1EA` | Body text, headings, outlines and the hard shadow |
| `--mute` | `#5C5866` | `#ABA6B4` | Secondary text, captions (6.3:1 on paper) |
| `--line` | `#17161A` | `#F4F1EA` | 2px outlines on cards, buttons, inputs |
| `--hairline` | `#D9D4C8` | `#34323B` | Dividers inside cards, table rows |
| `--shadow` | `#17161A` | `#000000` | Hard offset shadow colour |

### Brand

| Token | Light | Dark | Role |
|---|---|---|---|
| `--primary` | `#3D53E0` | `#8C9BFF` | Primary buttons, links, focus ring. White text on it is 5.9:1; in dark, ink text on it. |
| `--primary-hover` | `#2F43C4` | `#A6B2FF` | Primary button hover |
| `--accent` | `#F0407F` | `#FF6FA3` | One sharp accent: the handwritten underline, "new" badges, the active language pill. Large text or shapes only (3.7:1). |

### Stickers (from the logo pills)

Fills for tags, stickers, category chips and step numbers. Text on them is always `--ink`, never white.

| Token | Value | Logo source | Used for |
|---|---|---|---|
| `--sticker-orange` | `#FF9755` | top pill | Category: Sales and leads |
| `--sticker-pink` | `#FB6AA0` | bottom pill | Category: Customer chat |
| `--sticker-blue` | `#7FB0FF` | middle pill | Category: Operations |
| `--sticker-yellow` | `#FFD04B` | dot | Category: Reminders; "most popular" |
| `--sticker-mint` | `#BDE8CB` | (support) | Category: Fitness and health |

Dark mode keeps the same sticker fills (they read well on dark paper) with ink-dark text on them.

### Special and status

| Token | Value | Role |
|---|---|---|
| `--whatsapp` | `#25D366` | WhatsApp buttons only, ink text on it |
| `--success` | `#1F8A4C` | Form sent, "live" badge |
| `--warning` | `#A8670E` | Notes like "needs WhatsApp Business API" |
| `--error` | `#C8372D` | Form errors |

The brand gradient (orange → pink → blue) appears **only in the logo**. No gradient buttons, gradient text or purple washes.

## Typography

Google Fonts: `Baloo 2` (500, 700, 800), `Baloo Bhai 2` (500, 700, 800), `Hind` (400, 600), `Hind Vadodara` (400, 600), `Kalam` (700).

| Role | English | Hindi | Gujarati |
|---|---|---|---|
| Display / headings (`--font-display`) | Baloo 2 | Baloo 2 | Baloo Bhai 2 |
| Body, buttons, forms (`--font-body`) | Hind | Hind | Hind Vadodara |
| Handwritten notes (`--font-hand`) | Kalam | Kalam | Baloo Bhai 2 (no Gujarati handwriting face; used sparingly) |

The `<html lang>` attribute switches the stacks (see `tokens.css`).

### Scale

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `--fs-hero` | `clamp(44px, 8vw, 88px)` | 1.02 (hi/gu 1.15) | 800 | Home hero headline only |
| `--fs-h1` | `clamp(36px, 5.5vw, 60px)` | 1.05 (hi/gu 1.2) | 800 | Page titles |
| `--fs-h2` | `clamp(28px, 4vw, 44px)` | 1.1 (hi/gu 1.25) | 800 | Section titles |
| `--fs-h3` | 22px | 1.25 | 700 | Card titles, feature titles |
| `--fs-lg` | 19px | 1.6 | 400 | Lead paragraphs |
| `--fs-body` | 17px | 1.65 (hi/gu 1.8) | 400 | Body text |
| `--fs-sm` | 15px | 1.5 | 600 | Chips, labels, nav, buttons |
| `--fs-xs` | 13px | 1.4 | 600 | Fine print, footer legal |

- Body never below 16px; reading width max `68ch`.
- Hindi and Gujarati get taller line heights because of matras and conjuncts above and below the line.
- No ALL-CAPS or letter-spaced eyebrows: they mean nothing in Hindi and Gujarati. Section labels are sentence case at `--fs-sm`.

## Spacing

4-based scale: `--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32, `--s-7` 48, `--s-8` 64, `--s-9` 96 (px).

- Page gutter: `max(16px, 5vw)`.
- Section padding: `clamp(56px, 8vw, 112px)` top and bottom.
- Content width: `1180px`; text column `68ch`.
- Card padding: 24px (20px under 480px). Grid gap: 24px.

## Shape and depth

| Token | Value | Use |
|---|---|---|
| `--r-sm` | 10px | Inputs, small chips |
| `--r-md` | 18px | Cards, chat bubbles |
| `--r-lg` | 28px | Big panels, hero picture, CTA band |
| `--r-pill` | 999px | Buttons, language switch, tags, stickers |
| `--border` | `2px solid var(--line)` | Every card, button, input |
| `--sh-rest` | `4px 4px 0 var(--shadow)` | Cards and buttons at rest |
| `--sh-lift` | `7px 7px 0 var(--shadow)` | Hover (with `translate(-3px,-3px)`) |
| `--sh-press` | `0 0 0 var(--shadow)` | Active / pressed (with `translate(4px,4px)`) |

No blurred shadows, no glass, no blur backgrounds. Stickers may be rotated −4° to 4°.

## Components

**Buttons** (all pills, 2px ink border, `--sh-rest`, min height 48px, `--fs-sm` 700):

- *Primary*: `--primary` fill, white text. "View details", "Send".
- *WhatsApp*: `--whatsapp` fill, ink text, WhatsApp icon. The main call to action everywhere.
- *Secondary*: `--card` fill, ink text. "Call us", "All automations".
- *Quiet*: no border or shadow, ink text with a 2px `--accent` underline on hover.
- States: hover lifts (`--sh-lift`), active presses (`--sh-press`), focus shows a 3px `--primary` outline 3px outside, disabled is 45% opacity with no shadow and no lift. Motion uses `--spring`.

**Links** in text: `--primary`, underline 2px, offset 3px.

**Inputs**: `--card` fill, 2px ink border, `--r-sm`, 48px tall, 16px text (stops iOS zoom), focus = `--primary` border + outline.

**Navigation**: sticky paper bar with a hairline bottom. Logo left; links (Automations, How it works, Contact); language switch as a segmented pill `EN | हिं | ગુ` (active segment filled `--accent`); WhatsApp button right. Under 860px: logo, language switch and a menu button opening a full-width sheet.

**Automation card** (list page and home grid): `--card`, `--border`, `--r-md`, `--sh-rest`. Top: a rotated category sticker and a Lucide icon in a 48px sticker-coloured circle. Then title (`--fs-h3`), one-line outcome ("Replies to customers at 2 AM"), 2 or 3 industry chips, and "View details →". The whole card is the link; it lifts on hover.

**Steps** ("How it works" on detail pages): numbered pills connected by a hand-drawn arrow, horizontal on desktop, vertical on mobile.

**Chat mockup**: a drawn phone, chat bubbles in `--card` (customer) and `--sticker-mint` (bot), timestamps in `--mute`. Text changes with the language.

**FAQ**: `<details>` rows with a hairline divider, plus/minus icon.

**Contact dock** (mobile only, under 860px): fixed bottom bar with three equal buttons, WhatsApp, Call, Instagram, respecting the iPhone safe area.

**Marquee band**: a full-width ink strip with automation names in paper colour, separated by a small yellow pill. Stops under `prefers-reduced-motion`.

**Footer**: ink background, paper text, logo in white version, contact links, language links, © line.

## Imagery and icons

- **Icons**: Lucide, 1.75px stroke, 20 or 24px, `currentColor`. No emoji as icons.
- **Logo**: `brand/logo.png` (mark) and `brand/wordmark.png`. Needs an SVG and a white version for the dark footer (ask the designer).
- **Pictures**: drawn SVG/CSS phone and chat mockups; reel poster frames (`poster.jpg` from each reel folder) on detail pages linking to the Instagram reel. No stock photos.
- **Decorative stickers**: small pill and dot shapes in the four logo colours, scattered in the hero only.

## Motion

- `--glide: cubic-bezier(.22,1,.36,1)` for page and panel movement, `--spring: cubic-bezier(.34,1.56,.64,1)` for button and card lift.
- One purposeful motion per screen: hero stickers settle in, cards lift on hover, the marquee scrolls. All of it is turned off under `prefers-reduced-motion: reduce`.
