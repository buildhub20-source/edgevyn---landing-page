---
name: Edgevyn
description: "Clear Sky": a calm, airy, centred software-company site on a pale periwinkle ground, navy Manrope type, cobalt pill actions and real product windows in depth.
colors:
  ink: "#0B1530"
  ink-2: "#3A4566"
  ink-3: "#5B6585"
  cobalt: "#2B5FD9"
  cobalt-deep: "#1E4BB8"
  violet: "#6A4FD6"
  coral: "#E5533F"
  sky: "#F4F5FF"
  line: "#E2E6F3"
  line-strong: "#C3CBE6"
  field-stroke: "#D5DBEC"
  field-bg: "#FBFCFF"
  chrome: "#F7F8FC"
  white: "#FFFFFF"
  cobalt-on-navy: "#9DB7FF"
  well-cobalt: "#DCE6FF"
  well-coral: "#FFE3DD"
  well-coral-ink: "#B8402F"
  well-violet: "#E8E1FF"
  well-violet-ink: "#5238C2"
  well-rose: "#FFE1EC"
  well-rose-ink: "#B3275F"
  well-amber: "#FFEFD6"
  well-amber-ink: "#9A5A0B"
  well-green: "#DDF3E8"
  well-green-ink: "#1E7A4C"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(44px, 7.4vw, 96px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.4vw, 58px)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(36px, 5.2vw, 72px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.3vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.005em"
  label-sm:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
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
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.white}"
  button-line:
    backgroundColor: "rgba(255, 255, 255, 0.7)"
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
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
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
  show-tab:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.window}"
    padding: "10px 18px 10px 10px"
  show-tab-selected:
    backgroundColor: "#F5F8FF"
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
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
  band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.band}"
---

# Design System: Edgevyn

> Status: this system is shipped on the homepage (index.html, home.css, home.js). The generated inner pages (services, products, about, guides, privacy, terms, 404 from tools/build-pages.mjs) still link the retired styles.css, kinetic.css and pages.css and are due to be restyled to this system.

## Overview

**Creative North Star: "Clear Sky"**

A calm, open, light world. The ground runs from white into a pale periwinkle, with a faint navy dot grid and soft washes of cobalt light (left and centre) and coral light (right) that fade before they reach the edges. Navy ink sits on top in one typeface, Manrope, heavy and tightly tracked at display sizes and plain and roomy at reading sizes. Everything is centred, generous and quiet, so the loud things are few: one huge headline, cobalt pill buttons, and Edgevyn's own running products shown as real browser windows.

Proof is shown, never drawn. The signature object is the product window: a white browser frame with a soft chrome bar, a pill address field and a real screenshot. In the hero three of them stand in depth and lean with the pointer; in the showcase one sits on a softly tinted stage and switches with tabs. Surfaces are white panels with hairline borders and soft, navy-tinted shadows; corners are generously rounded, and every action and tag is a full pill.

Motion is rise-and-settle: things arrive from slightly below, slightly blurred or slightly small, and settle once. Loops are finite and pause off screen. Reduced motion turns all of it off and shows the settled state.

**Key Characteristics:**
- White-to-periwinkle ground with a masked dot grid and cobalt/coral light washes
- Manrope only: 800 with tight negative tracking for display, 400 body at 17px
- Cobalt is the action and emphasis colour; coral appears only as the pen stroke and as a light wash
- Real product windows (browser frames with real screenshots) as the main imagery
- White 20px panels, hairline borders, soft navy-tinted shadows
- Pills for every button, tag, chip and floating label
- Rise-and-settle motion, finite loops, nothing under reduced motion

## Colors

A cool, light palette: navy ink on white and periwinkle, one strong cobalt, with coral and violet held back as accents of light.

### Primary
- **Signal Cobalt** (cobalt): every primary action (filled pill buttons, the mobile nav call to action, selected chips), emphasis words in headings, the focus ring, link-coloured icons and the selected tab ring.
- **Deep Cobalt** (cobalt-deep): hover state of filled buttons, text links and small cobalt text on light grounds where cobalt itself is too light (the "fit" line under ways, footer link hover).

### Secondary
- **Pen Coral** (coral): the hand-drawn pen stroke under emphasised words, the right-hand light wash in the hero, band and contact panel, and the last step of the process line. Never a fill for buttons or body text.

### Tertiary
- **Dusk Violet** (violet): the midpoint between cobalt and coral, used only inside the cobalt-to-violet-to-coral process gradient and the third step ring.

### Neutral
- **Night Navy Ink** (ink): headings, body text, the statement band ground, hamburger bars.
- **Slate Ink** (ink-2): secondary text: leads, card descriptions, nav links, footer links (9.4:1 on white).
- **Quiet Slate** (ink-3): tertiary text: row labels ("Five products built and running today"), tab sub-lines, address bars, footer small print (5.9:1 on white).
- **Pale Sky** (sky): alternate section ground (About, the lower half of Process, the contact panel).
- **Hairline** (line): every border and divider on white: cards, pills, tab rest state, window chrome, footer rules.
- **Hairline Strong** (line-strong): border on hover for pills, tabs and guide cards.
- **Field Stroke** (field-stroke) and **Field Ground** (field-bg): form inputs and chips at rest.
- **Window Chrome** (chrome): browser bars on product windows.
- **Night Cobalt** (cobalt-on-navy): the emphasis colour on the navy band, where cobalt itself lacks contrast.

### Icon wells
Six pastel tints, each paired with a darker ink of the same hue, fill the small round icon wells: cobalt (well-cobalt with cobalt-deep), coral (well-coral / well-coral-ink), violet, rose, amber and green. A well always uses its own pair; icons inside are drawn line icons at 1.75 stroke.

### Named Rules
**The One Signal Rule.** Cobalt is the only colour that means "do this". Buttons, selected chips, selected tabs and focus are cobalt; nothing else is filled with a saturated colour.

**The Coral Is Light Rule.** Coral appears as a pen stroke or a blurred wash, never as a filled surface, a button or running text.

**The Two Strokes Rule.** The coral pen stroke marks at most one phrase per page region: the hero's closing words and the closing "yours" of the booking section. Every other emphasis is a cobalt word with no stroke.

## Typography

**Display Font:** Manrope (self-hosted variable 200 to 800, with system-ui, sans-serif)
**Body Font:** Manrope
**Label Font:** Manrope

**Character:** One geometric-humanist sans carries everything. Weight and tracking do the work: 800 with negative tracking reads confident and compact at display sizes; 400 at 17px with 1.6 line height reads calm at body sizes.

### Hierarchy
- **Display** (800, clamp(44px, 7.4vw, 96px), 1.02, -0.04em): the hero H1 only, centred, balanced wrap.
- **Statement** (800, clamp(36px, 5.2vw, 72px), 1.05, -0.04em): the turn line on the navy band, preceded by a 700 lead-in at clamp(22px, 2.6vw, 34px) in muted periwinkle.
- **Headline** (800, clamp(34px, 4.4vw, 58px), 1.06, -0.035em): section H2s, usually centred with a lead beneath.
- **Title** (800, 19 to 23px, 1.3, -0.015 to -0.02em): card and step headings (services, ways, steps, guides).
- **Lead** (400, clamp(17px, 1.3vw, 19px), 1.6, ink-2): the paragraph under a section headline; the hero subline runs to clamp(17px, 1.45vw, 20px) at 62ch.
- **Body** (400, 17px, 1.6; 16px under 640px): running text, max about 64ch.
- **Body small** (400, 15.5px): card descriptions.
- **Label** (700, 15px, -0.005em): buttons, nav links (600), pills, tab names, row labels. Sentence case, never uppercase.
- **Label small** (600 to 800, 14px): field labels, chips, float pills, footer column heads, fine print.

### Named Rules
**The Sentence Case Rule.** No uppercase, no wide letter-spacing, no small tracked labels above headings. Labels are sentence case at 14 to 15px bold.

**The Tight Display Rule.** Anything 34px and above is 800 with tracking between -0.035em and -0.04em; nothing below 19px is tracked tighter than -0.02em.

## Layout

A centred, single-column rhythm inside a 1200px content width plus a fluid gutter (clamp(20px, 5vw, 64px)). Sections breathe with clamp(80px, 12vh, 136px) vertical padding; section heads sit centred at up to 760px wide with clamp(40px, 6vh, 64px) below them, or split into a row (heading left, text link right) where a link belongs to the heading.

Grids: services 3 columns, ways 4, steps 4, guides 2, footer 1.6fr plus three columns, booking card 0.9fr / 1.1fr. Card gaps are 18px; step gaps 28px. At 1080px floats hide, grids drop to 2 columns and the booking card stacks; at 860px the nav becomes a drop panel and the footer goes 2-up; at 640px every grid is single column, hero buttons go full width and product tabs become a horizontal snap-scrolling strip.

The nav is 76px, sticky, transparent over the hero and frosted white with a hairline once scrolled. The hero pulls up under it and centres its text at 1080px max.

## Elevation & Depth

A soft, lifted system. White surfaces float off pale grounds on long, low-opacity shadows tinted with the navy ink, never grey or black. Depth is also built in real 3D in the hero: windows sit on translateZ layers inside a perspective stage and a white fade covers their lower edge.

### Shadow Vocabulary
- **Rest** (`0 1px 2px rgba(11,21,48,.05), 0 12px 32px -12px rgba(11,21,48,.16)`): cards and the services grid at rest; pills and guides on hover.
- **Lift** (`0 2px 4px rgba(11,21,48,.06), 0 24px 48px -18px rgba(11,21,48,.24)`): the showcase browser, the booking form, ways on hover.
- **Window** (`0 2px 4px rgba(11,21,48,.05), 0 40px 70px -30px rgba(11,21,48,.35)`): hero product windows.
- **Float** (`0 14px 30px -16px rgba(11,21,48,.35)` and `0 18px 36px -16px rgba(11,21,48,.28)`): floating pills and activity notes.
- **Cobalt glow** (`0 8px 20px -8px rgba(43,95,217,.55)`): under filled buttons only.
- **Ring** (`0 0 0 4px rgba(43,95,217,.12 to .14)`): selected tab and focused field.

### Named Rules
**The Navy Shadow Rule.** Every shadow is tinted with the ink (rgba(11,21,48,...)) or, under a cobalt button, with cobalt. Hard offset shadows and black shadows do not exist here.

**The Lift On Intent Rule.** Cards in a grid (ways, guides, trust pills) rise 2 to 4px and step up one shadow level on hover; large stages, the band and the booking form never move.

## Shapes

Generously rounded, never sharp. Pills (999px) for every button, nav link, trust pill, float label, chip and address field. Panels and cards 20px; product windows and tabs 16px; activity notes 14px; fields 12px; the showcase stage 28px; the navy band and the contact panel 32px. Icon wells are full circles everywhere (showcase tabs, guide cards, floating pills); step numbers are 48px circles with a 2px coloured ring. Borders are 1px hairlines on surfaces and 1.5px on interactive controls (buttons, tabs, fields, chips).

## Components

### Buttons
Soft, confident pills.
- **Shape:** full pill (999px), 44px minimum height, 54px for the large size.
- **Solid:** cobalt fill, white 15px 700 label, cobalt glow shadow, an optional arrow icon that slides 3px right on hover.
- **Hover / Focus:** deep cobalt, rises 1px, glow deepens; focus is a 3px cobalt outline at 3px offset. Disabled is a pale cobalt (#8EA6DE) with no shadow and a progress cursor.
- **Line:** 70% white fill, ink label, 1.5px #C9D0E6 border; on hover the border turns ink and the fill goes solid white.
- **Text link:** deep cobalt 700 with a 1.5px underline at 5px offset in 35% cobalt that becomes solid on hover.

### Trust pills
White 75% pills with a hairline, a 20px cobalt line icon and a 15px 700 product name. Hover: stronger border, 2px rise, rest shadow. Used for the row of live products under the hero.

### Floating label pills (hero, desktop only)
White 92% pills with a 34px round pastel icon well and an 800 14px label (LMS, ERP, AI, Stores, Apps). They pop in from 60% scale after the headline, bob on a 6s cycle four times, and drift against the pointer by up to 30px scaled per pill. Hidden below 1080px and never interactive.

### Product windows
White browser frames: a 34 to 42px chrome bar (#F7F8FC) with three grey dots and a white pill address field in quiet slate, then a real screenshot at 1200 by 692. In the hero, three windows stand in perspective (centre forward, sides turned 14 degrees inward and pushed back), lean with the pointer, straighten as the page scrolls and fade into white at the bottom; the front window cross-fades through products and updates its address. In the showcase a single 20px-radius browser sits on a 28px stage tinted from periwinkle to coral cream.

### Activity notes
14px-radius white cards with a 10px live dot (green or cobalt) that pings, and a 14px 700 line such as an alert or an order. They take turns appearing beside the hero windows, rising 10px into place.

### Show tabs
16px-radius white tabs with a 1.5px hairline, a 40px pastel icon well, a 15px 700 name and a 13px quiet sub-line. Selected: cobalt border, #F5F8FF fill and a 4px cobalt ring. Below 640px they scroll horizontally with snap and drop the sub-line.

### Cards / Containers
- **Corner Style:** 20px.
- **Background:** white on white or on sky.
- **Shadow Strategy:** rest shadow, lift on hover (see Elevation).
- **Border:** 1px hairline.
- **Internal Padding:** 28px (services cells 30px with 56px bottom for the arrow).
- **Services grid:** one 20px panel divided into cells by hairlines; each cell is a link with an 800 title, a slate description and a cobalt arrow pinned bottom-left that slides 5px on hover while the cell tints #F7F9FF.
- **Way card:** title, description and a "fit" line pinned to the bottom above a hairline in deep cobalt 700.
- **Guide card:** pastel icon well, 800 title, quiet audience line; hover raises 3px with the rest shadow.

### Steps
Four columns joined by a 2px cobalt to violet to coral line at 35% opacity. Each number is a 48px white circle with a 2px ring stepping cobalt, indigo, violet, coral and a 6px sky halo.

### Statement band
A 32px-radius navy panel lit by a cobalt glow top-left and a coral glow bottom-right; a muted periwinkle lead-in and a white 800 turn line with its emphasis in night cobalt.

### Inputs / Fields
- **Style:** 12px radius, 1.5px field stroke, field ground, 16px 500 ink text, cobalt caret; labels are 14px 700 above with optional hints in 500 quiet slate.
- **Focus:** cobalt border, white ground, 4px cobalt ring; no outline.
- **Error:** border #C2412F after user interaction; status lines in #B3321F (error) or #1E7A4C (success), 600.

### Chips
Checkbox chips as pills with a 1.5px field stroke and 14px 600 slate text; checked fills cobalt with white text; focus shows the cobalt outline on the pill.

### Navigation
Logo left, pill links in 15px 600 slate (hover: ink on a 5% ink tint), Book a call solid button right. Transparent over the hero, frosted white (86%, blur 14px) with a hairline once scrolled. Under 860px a two-bar toggle opens a white drop panel with 17px links and a full-width cobalt call to action.

### Footer
White, hairline top, 56px top padding; brand column with logo and a quiet blurb, three link columns headed in 14px 800 ink with 15px slate links that turn deep cobalt and underline on hover, and a full-width small print row under a hairline.

### Pen-stroke emphasis (signature)
Emphasised words turn cobalt and sit on a hand-drawn coral stroke (an SVG path, 5px round-capped, slightly rising left to right) sized 0.2em tall under the text, cloned per line fragment so a wrapped phrase gets one stroke per line. In the hero it draws in from 0 to full width after the words land.

### Motion grammar
- **Ease:** cubic-bezier(.16, 1, .3, 1) for everything that settles.
- **Hero assembly:** headline words rise 0.45em from a 2 degree tilt and 8px blur, 70ms apart; subline and actions fade up 14px at 0.55s and 0.7s; the pen stroke draws at 1s; pills pop in from 0.9s; windows rise 40px over 1.1s.
- **Below the fold:** each section block fades up 18px once over 0.9s when it enters.
- **Loops:** finite (pill bob x4, live-dot ping x6, one product cycle that settles on School ERP) and paused when the hero leaves view.
- **Pointer:** the hero stage tilts up to 5 degrees and pills drift; both return on pointer leave.
- **Reduced motion:** all animation and transition off; the settled state is shown, and a safety class settles the hero if animations never run.

## Do's and Don'ts

### Do:
- **Do** keep cobalt as the only filled action colour, on pill buttons of 44px minimum height.
- **Do** set every heading 34px and above in Manrope 800 with -0.035 to -0.04em tracking.
- **Do** show real product screenshots in browser frames as the main imagery.
- **Do** use white 20px panels with a hairline and the navy-tinted rest shadow, lifting on hover only for grid cards.
- **Do** put icons in round pastel wells, each with its own darker ink, drawn as 1.75-stroke line icons.
- **Do** keep motion rise-and-settle with the shared ease, loops finite, and everything off under reduced motion.

### Don't:
- **Don't** fill text with gradients; emphasis is a cobalt word, optionally on the coral pen stroke.
- **Don't** use coral as a button, a fill or running text.
- **Don't** use uppercase, wide-tracked labels or small kickers above headings.
- **Don't** use square corners, hard offset shadows or black/grey shadows.
- **Don't** bring back the dark kinetic marquee hero or a busy split hero.
- **Don't** add a second typeface.
