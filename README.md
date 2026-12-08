# Master Auto Collision Website

Marketing site for Master Auto Collision, 3015 Westwood Dr, Las Vegas, NV 89109 · (702) 381-0894.
Hours: Mon to Fri 9 AM to 5:30 PM · Sat 9 AM to 2 PM · Sun closed (from Google Maps, Dec 2026).
Static site (plain HTML, CSS and JavaScript, no build step). Works on Vercel or any regular host.
Built on the same structure as the Union Auto Body site, with Master's logo, a calm steel-blue / navy palette and the Anton / Inter / JetBrains Mono fonts.
Photos, reviews and shop details come from the shop's Google Maps listing.

## Structure

```
index.html              Markup (SEO head + JSON-LD, sections, gallery, SVG icon sprite)
404.html                Not-found page
css/
  base.css              Design tokens (colors, fonts), reset, typography, buttons
  layout.css            Progress bar, header + nav, mobile menu, footer, floating call button
  components.css        Estimate form, FAQ accordion, before/after slider, lightbox
  sections.css          Hero, services, process, gallery, reviews, contact
  responsive.css        Breakpoints: 1279px (nav), 1080px (tablet), 720px (mobile)
js/
  modules/              One small module per feature, each exposes init()
  main.js               Starts every module, isolated so one error can't break the page
images/
  logo.svg              Header/footer logo (outlined paths, no font needed)
  hero.jpg              Spare hero photo (not used while the video is on)
  before-after/         Before/after pairs (name-before.jpg, name-after.jpg)
  work/                 "Around the shop" gallery photos
videos/                 Hero video, compressed: desktop 1080p + mobile 720x1280 crop, with poster frames
brand/                  Logo for dark and light backgrounds, and the M badge on its own
blueprint/, framer/, content/   Design assets from the Framer version (not used by the site)
```

## Page sections

Hero with background video and estimate form, Services, Process, Our work (before/after sliders + gallery), Reviews (real Google reviews, continuous loop), FAQ, Contact with map.

## Before launch

1. **Form:** create a free form at formspree.io and replace `YOUR_FORM_ID` in the form `action` in `index.html`. Until then the form shows a "please call us" message instead of sending.
2. **Email:** in the Contact section, replace `EMAIL_HERE` (twice) and remove `hidden` from that row.
3. **Domain:** replace `masterautocollision.com` with the real domain in `index.html` (canonical, Open Graph, JSON-LD), `sitemap.xml` and `robots.txt`.
4. Hours may differ on holidays; update `index.html` (contact, footer, FAQ, JSON-LD) if they change.

## Editing

- **Gallery photos:** tiles are plain HTML inside `#galleryGrid`. The grid is 4 columns and fills with no gaps with 1 `big` tile plus 2, 6 or 10 `tall` tiles (currently 1 + 6).
- **Before/after pairs:** add both photos to `images/before-after/` and copy one `<figure class="ba-card">`. Use `ba-card--square` (current), `ba-card--wide` or `ba-card--tall`.
- **Reviews:** copied word for word from Google (5.0 from 57 reviews, Dec 2026). Add a review by copying one `<article class="t-card">`.
- **Colors and fonts:** CSS variables at the top of `css/base.css` (accent `#2E6DB4`, light accent `#7FB2EA`, navy ink `#0B1322`).

## Deploying to Vercel

Import the GitHub repo on vercel.com/new. No build settings needed (framework: Other, output: root).

## Hero video

Footage: "Man Air Brushing the Car Bumper" by Francisco Marquez on Pexels (https://www.pexels.com/video/man-air-brushing-the-car-bumper-4287374/), under the Pexels License: free for commercial use, no attribution required.

`js/modules/hero-video.js` shows the poster instantly, then loads the portrait clip on phones (under 768px) or the 720p clip on wider screens and fades it in. It is skipped on reduced motion, data saver and 2G (the poster stays), and pauses when the hero scrolls off screen or the tab is hidden.
Current files: `hero-desktop.mp4` 1280x720 (~1.1 MB) and `hero-mobile.mp4` 404x720 portrait crop (~0.45 MB), H.264, no audio, plus a first-frame poster for each.
