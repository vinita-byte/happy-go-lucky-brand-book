# Happy Go Lucky design system

Everything needed to recreate the Happy Go Lucky look in code, Figma, Canva or an AI design tool.
Source: https://happy-go-lucky-brand-book.vercel.app/
Full brand book (voice, copy, packaging): https://happy-go-lucky-brand-book.vercel.app/brand-book.md

## Machine readable files

| File | Use it for |
|---|---|
| /tokens.css | CSS custom properties. Paste into any stylesheet. |
| /tailwind-theme.css | Tailwind CSS v4 `@theme` block. |
| /design-tokens.json | W3C Design Tokens (DTCG) for Tokens Studio, Style Dictionary or Figma variables. |
| /downloads/hgl-brand-kit.zip | Every logo (SVG + PNG), favicon set and font file. |
| /brand/logo/ | Individual logo SVGs. PNGs in /brand/logo/png/. |
| /downloads/hgl-fonts.zip | Bricolage Grotesque + Poppins, SIL Open Font License 1.1. |

## Colour

| Name | Hex | Role | Text on it |
|---|---|---|---|
| Lucky Yellow | #F8E656 | Joy, optimism, hero moments | Soft Black |
| Lucky Green | #00BF63 | Action, luck, success | Soft Black, or white when contrast permits |
| Cloud | #F5F5F5 | Main backgrounds, cards, reading surfaces | Soft Black |
| Soft Black | #302F34 | Text, dark sections, outlines, icons, stamps | White, Lucky Yellow or Lucky Green |
| White | #FFFFFF | Logo fields, reverse text | Soft Black |

Ratio: 70% Cloud and white, 20% Soft Black, 10% Lucky Yellow or Lucky Green. One bright hero colour per section.

Accessibility: Soft Black on Lucky Yellow and on Cloud; white or Cloud on Soft Black. Check small text before placing it on Lucky Green. Never show success with green alone; add a label or icon. Keep visible hover and keyboard focus states.

## Typography

Load both from Google Fonts:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,600..800&family=Poppins:wght@400;500;600;700;800;900&display=swap">
```

**Display and logo: Bricolage Grotesque.** ExtraBold 800, width 75 to 80, tracking about −2% to −3.5%, line height 0.9 to 0.95. Headlines, section titles, social posts, stamps, and the wordmark itself.

```css
font-family: "Bricolage Grotesque", "Poppins", sans-serif;
font-weight: 800;
font-variation-settings: "wdth" 80;
letter-spacing: -0.035em;
line-height: 0.9;
```

**Body and interface: Poppins.** 400 for body, 500 for introductions and support lines, 700 to 800 for labels and buttons. Prices, dates and terms are always Poppins.

| Style | Font | Size | Weight | Line height | Notes |
|---|---|---|---|---|---|
| Hero headline | Bricolage Grotesque | clamp(70px, 8vw, 126px) | 800 | 0.9 | wdth 80, tracking −0.035em, second line in Lucky Green |
| Section heading | Bricolage Grotesque | large, compact | 800 | 0.9 | wdth 80 |
| Post headline (1080px post) | Bricolage Grotesque | at least 72px | 800 | 0.95 | wdth 75, tracking −2% |
| Post support line (1080px post) | Poppins | at least 28px | 500 | 1.4 | |
| Intro | Poppins | 18px | 500 | 1.6 | |
| Label / eyebrow | Poppins | 12px | 800 | | Uppercase, tracking 0.16em |

## Shape and surface

- Cards: radius 22px, 2px Soft Black border, no blur shadows.
- Stickers: Cloud fill, 2.5px Soft Black border, radius 34px, rotated −3deg, hard shadow `14px 16px 0 rgba(48,47,52,.16)`.
- Highlighted card: hard shadow `8px 8px 0 #302F34`.
- Labels and buttons: pills (radius 999px) with a 1.5px Soft Black outline; hover fills Soft Black with Lucky Yellow text.
- Circular stamps, hand-drawn arrows, underlines, clovers and stars as accents only.
- Sections alternate bright and neutral, separated by 2px Soft Black rules.

## Gradients (social posts, stories, banners; not website UI)

| Name | CSS | Text | Use for |
|---|---|---|---|
| Lucky Streak | `linear-gradient(135deg, #F8E656 0%, #7DD86A 52%, #00BF63 100%)` | Soft Black | Launches, big news |
| Sunny Side | `linear-gradient(160deg, #FFF6B8 0%, #F8E656 48%, #FFB547 100%)` | Soft Black | Offers, festive posts |
| Mint Fizz | `linear-gradient(180deg, #E9FBF1 0%, #8EE6B8 55%, #00BF63 100%)` | Soft Black | Product drops, gifts to self |
| Midnight Clover | `radial-gradient(120% 90% at 85% 8%, #00BF63 0%, #0F5A39 40%, #302F34 80%)` | Cloud | Night drops, limited editions |
| Clover Field | `radial-gradient(60% 55% at 12% 10%, #F8E656 0%, rgba(248,230,86,0) 100%), radial-gradient(70% 65% at 95% 100%, #00BF63 0%, rgba(0,191,99,0) 100%), #F5F5F5` | Soft Black | Carousels, quotes, reviews |
| Paper Sun | `radial-gradient(circle at 50% 118%, #F8E656 0%, #FBF3B8 30%, #F5F5F5 62%)` | Soft Black | Long reads, updates |

One gradient per post. Type stays solid, never gradient filled. Put the logo in the calmest corner.

## Logo

- Horizontal lockup (default): /brand/logo/hgl-logo-horizontal-primary.svg
- Stacked lockup (square spaces): /brand/logo/hgl-logo-stacked-primary.svg
- Clover mark: /brand/logo/hgl-mark-green.svg
- Colour versions: primary, reverse (on Soft Black), on-green, on-yellow, mono-ink.
- Minimum size: horizontal 24px tall on screen (6mm in print), stacked 64px tall (18mm in print), clover 16px.
- Only “Go” and the clover take the lucky colour. Never stretch, outline, shadow or recolour letters. Never retype the wordmark; use the files.

## Motion

Quick and light. Interface animation under 300ms, ease-out. Stickers may float gently. Respect `prefers-reduced-motion`: remove loops, swap bounces for colour or opacity changes.

## Hero recipe

Lucky Yellow background, 2px Soft Black bottom rule. Left: uppercase label, headline “Gift happy.” in Soft Black and “Get lucky.” in Lucky Green (Bricolage Grotesque 800), an 18px Poppins 500 intro. Right: the stacked logo on a rotated Cloud sticker card.
