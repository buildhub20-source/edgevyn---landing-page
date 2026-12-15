---
name: Edgevyn
description: "Kinetic": a calm, centred software-company site on warm paper, near-black Inter Tight type with JetBrains Mono labels, black pill actions and real product windows in depth.
colors:
  ink: "#0E0E10"
  ink-2: "#3A3A40"
  ink-3: "#55555C"
  ink-hover: "#2A2A2E"
  paper: "#F2F1EC"
  paper-deep: "#E9E7E0"
  well: "#E2DFD6"
  line: "rgba(14, 14, 16, 0.10)"
  line-strong: "#C9C8C2"
  field-stroke: "#D6D4CC"
  field-stroke-hover: "#B4B3AD"
  field-bg: "#FAF9F6"
  white: "#FFFFFF"
  on-ink-soft: "rgba(242, 241, 236, 0.62)"
  live: "#22A06B"
  success: "#1E7A4C"
  error: "#B3321F"
  error-stroke: "#C2412F"
typography:
  display:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(44px, 7.4vw, 96px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.4vw, 58px)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  statement:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(36px, 5.2vw, 72px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.3vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.005em"
  mono-label:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  mono-nav:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.04em"
  mono-field:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  dot: "50%"
  field: "12px"
  note: "14px"
  window: "16px"
  panel: "20px"
  stage: "28px"
  band: "32px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 64px)"
  max: "1200px"
  section: "clamp(80px, 12vh, 136px)"
  section-head: "clamp(40px, 6vh, 64px)"
  card: "28px"
  grid-gap: "18px"
  grid-gap-lg: "28px"
  nav-height: "76px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.ink-hover}"
    textColor: "{colors.white}"
  button-line:
    backgroundColor: "rgba(242, 241, 236, 0.7)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-line-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  button-lg:
    padding: "14px 28px"
    height: "54px"
  nav-link:
    textColor: "{colors.ink-3}"
    typography: "{typography.mono-nav}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  trust-pill:
    backgroundColor: "rgba(255, 255, 255, 0.75)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 18px 10px 14px"
  float-pill:
    backgroundColor: "rgba(255, 255, 255, 0.92)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 6px"
  icon-well:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dot}"
    size: "40px"
  show-tab:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.window}"
    padding: "10px 18px 10px 10px"
  show-tab-selected:
    backgroundColor: "{colors.field-bg}"
    textColor: "{colors.ink}"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.card}"
  input-field:
    backgroundColor: "{colors.field-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "13px 14px"
  input-field-focus:
    backgroundColor: "{colors.white}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.band}"
---

# Design System: Edgevyn

> Status: the Kinetic palette and type are shipped on the homepage (index.html, home.css, home.js) and on the generated inner pages (services, products, about, guides, privacy, terms, 404 from tools/build-pages.mjs, via the `[data-theme="kinetic"]` block in kinetic.css). The site now shares one theme. The inner pages share the palette and type but still use the older layout components from styles.css, kinetic.css and pages.css; the homepage layout and components below are the reference for restyling them.

## Overview

**Creative North Star: "Kinetic"**

A calm, open, warm-light world. The ground is warm paper, with a faint ink dot grid and soft taupe washes at the left and right edges and a faint ink glow behind the hero windows, all fading before they reach the edges. Near-black ink sits on top in Inter Tight, heavy and very tightly tracked at display sizes and plain and roomy at reading sizes, with JetBrains Mono as the small, quiet voice of labels. Everything is centred, generous and quiet, so the loud things are few: one huge headline, black pill buttons, and Edgevyn's own running products shown as real browser windows.

Proof is shown, never drawn. The signature object is the product window: a white browser frame with a warm chrome bar, a pill address field in mono and a real screenshot. In the hero three of them stand in depth and lean with the pointer; in the showcase one sits on a deeper paper stage and switches with tabs. Surfaces are white panels with hairline borders and soft, ink-tinted shadows; corners are generously rounded, and every action and tag is a full pill. The palette is monochrome: colour comes only from the screenshots and the live dot.

Motion is rise-and-settle: things arrive from slightly below, slightly blurred or slightly small, and settle once. Loops are finite and pause off screen. Reduced motion turns all of it off and shows the settled state.

**Key Characteristics:**
- Warm paper ground with a masked ink dot grid and soft taupe edge washes
- Inter Tight 800 with very tight tracking for display, 400 body at 17px; JetBrains Mono for small labels
- Ink is the action colour: black pill buttons, selected chips and tabs, focus
- An ink pen stroke under the hero's closing words and the closing "yours"
- Real product windows (browser frames with real screenshots) as the main imagery
- White 20px panels, hairline borders, soft ink-tinted shadows
- Pills for every button, tag, chip and floating label; round monochrome icon wells
- Rise-and-settle motion, finite loops, nothing under reduced motion

## Colors

A warm monochrome palette: near-black ink on warm paper and white, with three paper depths and no hue except the screenshots and the live dot.

### Primary
- **Kinetic Ink** (ink): every primary action (solid pill buttons, the mobile nav call to action, selected chips), the selected tab border, the focus ring, the pen stroke, headings, body text, the statement band ground, icon strokes in wells and trust pills.
- **Ink Hover** (ink-hover): hover state of solid buttons, text links and footer link hover, and step numbers.

### Neutral
- **Graphite** (ink-2): secondary text: leads, card descriptions, footer links, chips at rest (10:1 on paper).
- **Quiet Graphite** (ink-3): tertiary text and quiet emphasis: nav links, row labels, "fit" lines, address bars, tab sub-lines, footer small print, and the grey emphasis words in section headlines ("live today", "years of support") (6.4:1 on paper).
- **Warm Paper** (paper): page ground, nav when scrolled (86%), hero, products and footer.
- **Deep Paper** (paper-deep): alternate section ground (About, the lower half of Process, the showcase stage, the contact panel) and the halo around step numbers.
- **Well Stone** (well): fill of every round icon well, always with ink icons.
- **Hairline** (line): every border and divider on white and paper: cards, pills, tab rest state, window chrome, footer rules.
- **Hairline Strong** (line-strong): border on hover for pills, tabs, guide cards and the line button at rest; also the soft emphasis on the band.
- **Field Stroke**, **Field Stroke Hover** and **Field Ground** (field-stroke, field-stroke-hover, field-bg): form inputs and chips. Field Ground also tints the window chrome bars, the selected tab and services cells on hover; Field Stroke draws the window dots and the About fact rules.
- **On-Ink Soft** (on-ink-soft): the lead-in line on the ink band.
- **Live, Success, Error** (live, success, error, error-stroke): the pinging live dot on activity notes, and form status lines and invalid field borders. These are the only hues in the system and are used for nothing else.

### Named Rules
**The One Ink Rule.** Ink is the only colour that means "do this". Buttons, selected chips, selected tabs and focus are ink; nothing is filled with a saturated colour.

**The Monochrome Rule.** No brand hue in the interface. Warm paper, white and ink carry everything; colour arrives only inside product screenshots and the live and status signals.

**The Two Strokes Rule.** The ink pen stroke marks at most one phrase per page region: the hero's closing words and the closing "yours" of the booking section. Other emphasis is a quiet-graphite word with no stroke (Hairline Strong on the band).

## Typography

**Display Font:** Inter Tight (Google Fonts 400, 500, 600, 800, with Helvetica Neue, Arial, sans-serif)
**Body Font:** Inter Tight (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (Google Fonts 400, 500, with ui-monospace, Consolas, monospace)

**Character:** A compact grotesque does all the reading; weight and very tight tracking make it feel engineered and confident at display sizes, calm at 17px. The mono is the system's quiet voice: small, uppercase or plainly tracked, it names things (nav, fields, rows, addresses) without competing with the headlines.

### Hierarchy
- **Display** (800, clamp(44px, 7.4vw, 96px), 1, -0.045em): the hero H1 only, centred, balanced wrap.
- **Statement** (800, clamp(36px, 5.2vw, 72px), 1.05, -0.04em): the turn line on the ink band, preceded by a 700 lead-in at clamp(22px, 2.6vw, 34px) in on-ink soft.
- **Headline** (800, clamp(34px, 4.4vw, 58px), 1.06, -0.045em): section H2s, usually centred with a lead beneath.
- **Title** (800, 19 to 23px, 1.3, -0.015 to -0.02em): card and step headings (services, ways, steps, guides).
- **Lead** (400, clamp(17px, 1.3vw, 19px), 1.6, ink-2): the paragraph under a section headline; the hero subline runs to clamp(17px, 1.45vw, 20px) at 62ch.
- **Body** (400, 17px, 1.6; 16px under 640px): running text, max about 64ch.
- **Body small** (400, 15.5px): card descriptions.
- **Label** (700, 15px, -0.005em): buttons, pills, tab names. Sentence case, Inter Tight.
- **Mono label** (JetBrains Mono 500, 13px, 0.06em, uppercase): trust row label, stack label, footer column heads; the "fit" line runs at 12.5px, 0.04em in quiet graphite.
- **Mono nav** (JetBrains Mono 400, 13px, 0.04em, uppercase, quiet graphite): nav links; 15px in the mobile drop panel.
- **Mono field** (JetBrains Mono 500, 14px, 0.02em, sentence case): field labels and the "needs" legend; address bars in windows at 12 to 13px.

### Named Rules
**The Two Voices Rule.** Inter Tight for everything that is read or clicked; JetBrains Mono only for small labels that name things. Uppercase exists only in the mono, at 12.5 to 13px with 0.04 to 0.06em tracking. No third typeface.

**The Tight Display Rule.** Anything 34px and above is 800 with tracking between -0.04em and -0.045em; nothing below 19px is tracked tighter than -0.02em.

## Layout

A centred, single-column rhythm inside a 1200px content width plus a fluid gutter (clamp(20px, 5vw, 64px)). Sections breathe with clamp(80px, 12vh, 136px) vertical padding; section heads sit centred at up to 760px wide with clamp(40px, 6vh, 64px) below them, or split into a row (heading left, text link right) where a link belongs to the heading.

Grids: services 3 columns, ways 4, steps 4, guides 2, footer 1.6fr plus three columns, booking card 0.9fr / 1.1fr. Card gaps are 18px; step gaps 28px. At 1080px floats hide, grids drop to 2 columns and the booking card stacks; at 860px the nav becomes a drop panel and the footer goes 2-up; at 640px every grid is single column, hero buttons go full width and product tabs become a horizontal snap-scrolling strip.

The nav is 76px, sticky, transparent over the hero and frosted paper with a hairline once scrolled. The hero pulls up under it and centres its text at 1080px max.

## Elevation & Depth

A soft, lifted system. White surfaces float off paper grounds on long, low-opacity shadows tinted with the ink, never grey offsets. Depth is also built in real 3D in the hero: windows sit on translateZ layers inside a perspective stage and a paper fade covers their lower edge.

### Shadow Vocabulary
- **Rest** (`0 1px 2px rgba(14,14,16,.05), 0 12px 32px -12px rgba(14,14,16,.16)`): cards and the services grid at rest; pills and guides on hover.
- **Lift** (`0 2px 4px rgba(14,14,16,.06), 0 24px 48px -18px rgba(14,14,16,.24)`): the showcase browser, the booking form, ways on hover.
- **Window** (`0 2px 4px rgba(14,14,16,.05), 0 40px 70px -30px rgba(14,14,16,.35)`): hero product windows.
- **Float** (`0 14px 30px -16px rgba(14,14,16,.35)` and `0 18px 36px -16px rgba(14,14,16,.28)`): floating pills and activity notes.
- **Ink glow** (`0 8px 20px -8px rgba(14,14,16,.55)`): under solid buttons only.
- **Ring** (`0 0 0 4px rgba(14,14,16,.12 to .14)`): selected tab and focused field.

### Named Rules
**The Soft Ink Shadow Rule.** Every shadow is a long, blurred, negative-spread shadow tinted with the ink (rgba(14,14,16,...)). Hard offset shadows do not exist here.

**The Lift On Intent Rule.** Cards in a grid (ways, guides, trust pills) rise 2 to 4px and step up one shadow level on hover; large stages, the band and the booking form never move.

## Shapes

Generously rounded, never sharp. Pills (999px) for every button, nav link, trust pill, float label, chip, stack tag and address field. Panels and cards 20px; product windows and tabs 16px; activity notes 14px; fields 12px; the showcase stage 28px; the ink band and the contact panel 32px. Icon wells are full circles everywhere (showcase tabs, guide cards, floating pills); step numbers are 48px circles with a 2px ink ring. Borders are 1px hairlines on surfaces and 1.5px on interactive controls (buttons, tabs, fields, chips).

## Components

### Buttons
Soft, confident black pills.
- **Shape:** full pill (999px), 44px minimum height, 54px for the large size.
- **Solid:** ink fill, white 15px 700 label, ink glow shadow, an optional arrow icon that slides 3px right on hover.
- **Hover / Focus:** ink hover, rises 1px, glow deepens; focus is a 3px ink outline at 3px offset. Disabled is a mid grey (#9A9A9E) with no shadow and a progress cursor.
- **Line:** 70% paper fill, ink label, 1.5px hairline-strong border; on hover the border turns ink and the fill goes solid white.
- **Text link:** ink-hover 700 with a 1.5px underline at 5px offset in 35% ink that becomes solid on hover.

### Trust pills
White 75% pills with a hairline, a 20px ink line icon and a 15px 700 product name, under a mono uppercase row label. Hover: hairline-strong border, 2px rise, rest shadow. Used for the row of live products under the hero.

### Floating label pills (hero, desktop only)
White 92% pills with a 34px round stone icon well and an 800 14px label (LMS, ERP, AI, Stores, Apps). They pop in from 60% scale after the headline, bob on a 6s cycle four times, and drift against the pointer by up to 30px scaled per pill. Hidden below 1080px and never interactive.

### Product windows
White browser frames: a 34 to 42px chrome bar in field ground with three stone dots and a white pill address field in mono quiet graphite, then a real screenshot at 1200 by 692. In the hero, three windows stand in perspective (centre forward, sides turned 14 degrees inward and pushed back), lean with the pointer, straighten as the page scrolls and fade into paper at the bottom; the front window cross-fades through products and updates its address. In the showcase a single 20px-radius browser sits on a 28px deep-paper stage.

### Activity notes
14px-radius white cards with a 10px live dot (green, or ink on the right-hand note) that pings, and a 14px 700 line such as an alert or an order. They take turns appearing beside the hero windows, rising 10px into place.

### Show tabs
16px-radius white tabs with a 1.5px hairline, a 40px stone icon well, a 15px 700 name and a 13px quiet sub-line. Selected: ink border, field-ground fill and a 4px ink ring at 12%. Below 640px they scroll horizontally with snap and drop the sub-line.

### Cards / Containers
- **Corner Style:** 20px.
- **Background:** white on paper or deep paper.
- **Shadow Strategy:** rest shadow, lift on hover (see Elevation).
- **Border:** 1px hairline.
- **Internal Padding:** 28px (services cells 30px with 56px bottom for the arrow).
- **Services grid:** one 20px panel divided into cells by hairlines; each cell is a link with an 800 title, a graphite description and an ink arrow pinned bottom-left that slides 5px on hover while the cell tints field ground.
- **Way card:** title, description and a "fit" line pinned to the bottom above a hairline in mono uppercase quiet graphite.
- **Guide card:** stone icon well, 800 title, quiet audience line; hover raises 3px with the rest shadow.

### Steps
Four columns joined by a 2px ink to quiet graphite to ink line at 35% opacity. Each number is a 48px white circle with a 2px ink ring (quiet graphite on the third) and a 6px deep-paper halo, numerals 800 in ink hover.

### Statement band
A flat 32px-radius ink panel; an on-ink-soft lead-in and a white 800 turn line with its emphasis in hairline strong.

### Inputs / Fields
- **Style:** 12px radius, 1.5px field stroke, field ground, 16px 500 ink text in Inter Tight, ink caret; labels are mono 14px 500 above with optional hints in 500 quiet graphite.
- **Focus:** ink border, white ground, 4px ink ring at 14%; no outline.
- **Error:** border error-stroke after user interaction; status lines in error or success, 600.

### Chips
Checkbox chips as pills with a 1.5px field stroke and 14px 600 graphite text; checked fills ink with white text; focus shows the ink outline on the pill.

### Icon wells
Round wells (34px in float pills, 40px in tabs and guides, 34px on mobile) in well stone with ink line icons at 1.75 stroke. One pairing everywhere; no per-product tints.

### Navigation
Logo left, pill links in mono 13px uppercase quiet graphite (hover: ink on a 5% ink tint), Book a call solid button right. Transparent over the hero, frosted paper (86%, blur 14px) with a hairline once scrolled. Under 860px a two-bar toggle opens a white drop panel with 15px mono links and a full-width ink call to action in Inter Tight.

### Footer
Paper, hairline top, 56px top padding; brand column with logo and a quiet blurb, three link columns headed in mono 13px uppercase with 15px graphite links that turn ink hover and underline on hover, and a full-width small print row under a hairline.

### Pen-stroke emphasis (signature)
Emphasised words sit on a hand-drawn ink stroke (an SVG path, 5px round-capped, slightly rising left to right) sized 0.2em tall under the text, cloned per line fragment so a wrapped phrase gets one stroke per line. In the hero it draws in from 0 to full width after the words land.

### Motion grammar
- **Ease:** cubic-bezier(.16, 1, .3, 1) for everything that settles.
- **Hero assembly:** headline words rise 0.45em from a 2 degree tilt and 8px blur, 70ms apart; subline and actions fade up 14px at 0.55s and 0.7s; the pen stroke draws at 1s; pills pop in from 0.9s; windows rise 40px over 1.1s.
- **Below the fold:** each section block fades up 18px once over 0.9s when it enters.
- **Loops:** finite (pill bob x4, live-dot ping x6, one product cycle that settles on School ERP) and paused when the hero leaves view.
- **Pointer:** the hero stage tilts up to 5 degrees and pills drift; both return on pointer leave.
- **Reduced motion:** all animation and transition off; the settled state is shown, and a safety class settles the hero if animations never run.

## Do's and Don'ts

### Do:
- **Do** keep ink as the only filled action colour, on pill buttons of 44px minimum height.
- **Do** set every heading 34px and above in Inter Tight 800 with -0.04 to -0.045em tracking.
- **Do** use JetBrains Mono only for small labels (nav, field labels, legends, row and stack labels, footer heads, fit lines, address bars).
- **Do** show real product screenshots in browser frames as the main imagery.
- **Do** use white 20px panels with a hairline and the ink-tinted rest shadow, lifting on hover only for grid cards.
- **Do** put icons in round stone wells with ink, drawn as 1.75-stroke line icons.
- **Do** keep motion rise-and-settle with the shared ease, loops finite, and everything off under reduced motion.

### Don't:
- **Don't** fill text with gradients; emphasis is the ink pen stroke or a quiet-graphite word.
- **Don't** bring a brand hue (cobalt, coral, violet) back into the interface, or tint icon wells per product.
- **Don't** set uppercase in Inter Tight, or put small tracked kickers above headings.
- **Don't** use square corners or hard offset shadows.
- **Don't** bring back the dark kinetic marquee hero or a busy split hero.
- **Don't** add a third typeface.
