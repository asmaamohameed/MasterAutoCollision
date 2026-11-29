# Union Auto Body Website

Marketing site for Union Auto Body, 1660 Almaden Expy, San Jose, CA 95125 · (408) 386-4369.
Static site (plain HTML, CSS and JavaScript, no build step). Works on Vercel or any regular host.
Built on the same structure as the Claro Auto Body site, with Union's logo, red/charcoal colors and the Anton / Inter / JetBrains Mono fonts.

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
  logo.svg              Header/footer logo
  hero.jpg              Spare hero photo (not used while the video is on)
  before-after/         Before/after pairs (name-before.jpg, name-after.jpg)
  work/                 "Around the shop" gallery photos
videos/                 Hero video, compressed: desktop 1080p + mobile 720x1280 crop, with poster frames
brand/, blueprint/, framer/, content/   Design assets from the Framer version (not used by the site)
```

## Page sections

Hero with background video and estimate form, Services, Process, Our work (before/after sliders + gallery), Reviews (real Google reviews, continuous loop), FAQ, Contact with map.

## Before launch

1. **Form:** create a form at formspree.io and replace `YOUR_FORM_ID` in the form `action` in `index.html`. Until then the form shows a "please call us" message instead of sending. The form has an optional photo field (`photos`, up to 5 images, 10 MB each): Formspree only accepts files on a paid plan (Personal or higher). On the free plan, remove the `.upload` block or submissions with photos will fail.
2. **Email:** in the Contact section, replace `EMAIL_HERE` (twice) and remove `hidden` from that row.
3. **Domain:** replace `unionautobody.com` with the real domain in `index.html` (canonical, Open Graph, JSON-LD), `sitemap.xml` and `robots.txt`.
4. Hours may differ on holidays; update `index.html` (contact, footer, FAQ, JSON-LD) if they change.

## Editing

- **Gallery photos:** tiles are plain HTML inside `#galleryGrid`. The grid is 4 columns and fills with no gaps with 1 `big` tile plus 2, 6 or 10 `tall` tiles (currently 1 + 6).
- **Before/after pairs:** add both photos to `images/before-after/` and copy one `<figure class="ba-card">`. Use `ba-card--square` (current), `ba-card--wide` or `ba-card--tall`.
- **Reviews:** copied word for word from Google. Add a review by copying one `<article class="t-card">`.
- **Colors and fonts:** CSS variables at the top of `css/base.css`.

## Deploying to Vercel

Import the GitHub repo on vercel.com/new. No build settings needed (framework: Other, output: root).

## Hero video

`js/modules/hero-video.js` shows the poster instantly, then loads the portrait clip on phones (under 768px) or the 1080p clip on wider screens and fades it in. It is skipped on reduced motion, data saver and 2G (the poster stays), and pauses when the hero scrolls off screen or the tab is hidden.
To swap the video, re-encode a new source into `videos/hero-desktop.mp4` (1920x1080) and `videos/hero-mobile.mp4` (720x1280, cropped around the action) plus a first-frame poster for each.
