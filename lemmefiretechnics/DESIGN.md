---
name: Lemme Fire Technics
description: Fire-safety and first-aid training by a Brussels professional firefighter: bold slabs of station colour, real photos, big condensed type.
colors:
  board-enamel: "#F2F1EC"
  board-enamel-deep: "#E8E6DF"
  tape-ink: "#111111"
  ink-secondary: "#3A3A38"
  ink-muted: "#5E5E5A"
  aluminium-light: "#D9DBDC"
  aluminium: "#B9BCBE"
  aluminium-edge: "#8A8F94"
  marker-red: "#D7261E"
  marker-red-deep: "#B01D16"
  tag-yellow: "#F2C200"
  tag-green: "#187A41"
  paper-white: "#FFFFFF"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 7.4vw, 5.9rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7.5vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.92
    fontVariation: "'wdth' 68"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 0.92
    fontVariation: "'wdth' 68"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  panel: "28px"
  card: "16px"
  tag: "10px"
  field: "14px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "40px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.marker-red}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    padding: "8px 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.marker-red-deep}"
  button-ink:
    backgroundColor: "{colors.tape-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    height: "52px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.tape-ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  tag-fire-team:
    backgroundColor: "{colors.tag-yellow}"
    textColor: "{colors.tape-ink}"
    rounded: "{rounded.tag}"
    padding: "10px 14px"
  tag-first-aid:
    backgroundColor: "{colors.tag-green}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.tag}"
    padding: "10px 14px"
  tag-firefighter:
    backgroundColor: "{colors.tape-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.tag}"
    padding: "10px 14px"
  panel-white:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.tape-ink}"
    rounded: "{rounded.panel}"
  panel-ink:
    backgroundColor: "{colors.tape-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.panel}"
  field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.tape-ink}"
    rounded: "{rounded.field}"
    padding: "11px 14px"
---

# Design System: Lemme Fire Technics

## Overview

**Creative North Star: "La Caserne en Couleurs"** (the station in colour).

The site is built from the colours a Belgian fire station is actually made of: black turnout gear, the yellow of fire-team tags and hi-vis, first-aid green, the red of the engine, the pale enamel of the station walls. Each piece of content sits on its own slab of one of those colours, with big rounded corners, so that on a phone the page reads as a stack of distinct blocks instead of one long ruled document. Real photos of David and his groups are large and edge to edge inside the slabs.

It replaced "Le Tableau de Garde", a duty-board look built from 3px black rules, tape strips and pinned prints. The owner liked its colours but found the rules read like a Word document, unreadable on a phone. The colours, the condensed type, the course tags and the red marker strokes stayed; the rules, tape headings and board columns went.

**Key Characteristics:**
- Light enamel ground; content on rounded slabs of white, black, yellow and green.
- Huge condensed uppercase headings, no tape strip, the lead beside the heading on desktop.
- Bento compositions: one large photo tile next to smaller colour tiles of different sizes.
- Pills for buttons and chips; course tags as rounded rows with an arrow.
- One red action per view; red marker strokes under one word.

## Colors

The palette is the station's own. Colour fills whole slabs, not borders.

### Primary
- **Marker Red** (#D7261E): the one primary action per view, and the hand-drawn marker strokes. Deep red (#B01D16) on hover.

### Secondary
- **Fire-Team Yellow** (#F2C200): fire-team (EPI) course tags, the qualification tile, notes (China, course goals, firefighter disclaimer), footer headings.
- **First-Aid Green** (#187A41): first-aid course tags, the specialisation tile, check marks in competency lists.

### Neutral
- **Board Enamel** (#F2F1EC) and **Enamel Deep** (#E8E6DF): the page ground; the deep tone marks the "Ce que j'offre" band.
- **Tape Ink** (#111111): text, black slabs (expertise, China, contact details, firefighter offer, footer), ink buttons.
- **Ink Secondary** (#3A3A38) and **Muted** (#5E5E5A): body and meta text on light grounds. On black slabs, secondary text is white at 70 to 85% opacity.
- **Aluminium** (#D9DBDC): the fixed header bar only.
- **Paper White** (#FFFFFF): white slabs, cards, fields.

### Named Rules
**The One Red Rule.** In any view, red marks one action (plus marker strokes). Other buttons are ink, white (on black) or outlined ink.

**The Three Tags Rule.** Yellow is the fire team, green is first aid, black is firefighter modules (white when it sits on a black slab). No fourth tag colour, no gradients except the dark scrim under a title set on a photo.

**The No Rules Rule.** No ruled lines as structure: no border-top/bottom dividers, no vertical column rules. Separate with space, slabs of colour and rounded cards.

## Typography

**Font:** Archivo, self-hosted variable (width 62 to 125%, weight 100 to 900).

### Hierarchy
- **Display** (800, width 68%, uppercase, line-height 0.92): page H1s, clamp 2.6rem to 5.9rem; the last word may carry a red marker underline.
- **Headline** (same face): section H2s, clamp 2.75rem to 5.75rem, ink on light, white on black; the lead paragraph sits to its right from 1024px.
- **Title** (same face, 1.4rem to 3.75rem): tile and card headings, course names, titles set on photos.
- **Body** (400, 17px, line-height 1.625, max about 65ch).
- **Label** (600, normal width, sentence case, 0.9375rem, no tracking): form labels and fact labels (contact details, "En bref", course and level facts). Button text keeps the condensed caps.
- **Size scale:** 0.8125, 0.9375, 1.0625 (body), 1.125 (leads), 1.25, 1.5, 2 and 2.25rem, plus the display clamps. No other one-off sizes.
- **FAQ questions** (600, 18 to 20px, sentence case).

### Named Rules
**The No Kicker Rule.** Nothing sits above a heading. Tags, chips and meta lines go under it.

**The Tabular Rule.** Durations, counts, sessions and module numbers use tabular figures.

## Layout

Max width 80rem with 20px gutters on phones, 32px on small tablets, 40px on desktop. Sections are about 112px apart on desktop and 80px on phones. Gaps between slabs are 16 to 24px.

- **Home "Qui je suis":** bento grid of 12 columns: David's photo (5 columns, two rows), a black expertise tile (7), then a yellow qualification tile (4) and a green specialisation tile (3). A full-width black China slab follows: text and a yellow note on the left, a photo mosaic on the right; on phones and tablets the photos become a row you swipe.
- **Home "Ce que j'offre":** two big slabs side by side on the deep enamel band: civil in white, firefighters in black. Each opens with a photo and the title set on it, then the description, topic chips, course rows and a button.
- **Contact:** black details slab (photo, email, place) next to a white form slab; the form comes first on phones.
- **FAQ:** under contact. Title, lead and an email button on the left, sticky on desktop; question cards on the right.
- **Course lists:** one white slab per course, photo on the left (edge to edge), content on the right.
- **Course page:** level cards in a grid (two columns, three when the count is a multiple of three), photo on top.
- **Level page:** three stat tiles, a white checklist slab, a yellow goals slab (sticky on desktop), and on phones a frosted fixed action bar.

## Elevation & Depth

Mostly flat colour. White slabs and cards carry one soft shadow so they lift off the enamel; black, yellow and green slabs are flat. Links that are cards lift 2px on hover with a deeper shadow. Photos inside cards zoom 4% on hover.

### Shadow Vocabulary
- **Slab** (`0 1px 2px rgba(17,17,17,.06), 0 22px 44px -28px rgba(17,17,17,.32)`): white panels and cards.
- **Lift** (`0 1px 2px rgba(17,17,17,.06), 0 30px 50px -28px rgba(17,17,17,.45)`): hovered card links.
- **Tag edge** (`0 1px 0 rgba(0,0,0,.35), 0 2px 4px rgba(0,0,0,.12)`): course tags.
- **Print** (`0 1px 2px rgba(0,0,0,.16), 0 12px 24px -10px rgba(0,0,0,.35)`): video cards and gallery prints.

### Named Rules
**The Soft Depth Rule.** Shadows always have an offset and a blur. No glow, no zero-blur block shadow.

## Shapes

Generous and round: 28px on slabs (22px on phones), 16px on cards and inner tiles, 10px on tags, 14px on fields, full pills on buttons, chips and the language switch. Round icon buttons (close, carousel arrows, FAQ toggle). The hero photo is a plain rounded slab with David's card overlapping its bottom edge. Nothing is tilted: no magnets, no rotated notes or cards; the red marker strokes are the only hand-made touch.

## Components

### Buttons
- **Shape:** pill, min height 48px, condensed uppercase label.
- **Primary:** Marker Red, white text; deep red on hover.
- **Ink:** black, white text. **White:** on black slabs; yellow on hover. **Line:** 2px inset ink outline; fills ink on hover.

### Chips
- Pill, 600 weight. On white slabs: enamel ground; on black: white at 10%. They state topics and are never controls.

### Course tags
- Rounded (10px; 16px as full-width course rows) in the three tag colours, course name in condensed caps, level count or duration under it, an arrow on the right in rows. Lift 2px on hover.

### Slabs and cards
- **Slab:** `.panel` plus a colour (`panel-white`, `panel-ink`, `panel-yellow`, `panel-green`), overflow hidden so photos run to the edge.
- Never nest a slab in a slab; inner tiles use 16px radius and a tint (white at 8% on black, enamel on white).

### Inputs
- White, 2px aluminium-edge border (#8A8F94), 14px radius; ink border on hover; ink border plus a 3px red outline on focus. Sentence-case label above (600).

### FAQ
- Native `details` cards (white, 16px radius). A round plus button turns 45 degrees and fills ink when open.

### Navigation
- **Desktop:** aluminium bar, condensed links, active link underlined by a marker stroke, pill language switch, ink Contact pill.
- **Mobile:** a full-height enamel panel of white rounded blocks: Accueil, Formations (with the two category tags), Galerie, then the red Contact button.

### Footer
- Black band with rounded top corners, yellow column headings, white links, a tinted bottom strip.

### Marker strokes (signature)
- Red hand-drawn SVG strokes (underline, loop, arrow) drawn in with a clip-path wipe when they scroll into view. At most one per section heading or call to action.

## Motion

One curve for everything: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (src/index.css). Only `transform` and `opacity` move. Reduced motion: no reveals, no delays.

- **Scroll reveal** (src/lib/reveal.ts): `data-reveal` on a block, or `data-reveal-stagger` on a container whose children reveal one by one. Blocks rise 32px and fade in (0.8s); blocks entering together cascade 70ms apart in reading order. Only blocks below the fold are hidden, after load: the prerendered HTML never hides anything. Never nest a revealed block inside another.
- **Hero, first load only:** the photo settles from 106% (1.4s), David's card lands (0.7s, 0.45s delay), the red underline and arrow draw themselves. The hero text never animates.
- **Marker strokes** below the fold draw in once when they scroll into view.
- **Entrances:** dropdown 150ms, mobile menu 180ms, modals 260ms (scale from 0.96), cookie banner 0.4s after 0.6s, FAQ answers 240ms, form result 300ms with the tick popping in. Exits are instant.
- **Swaps** (level photos, gallery filter, certificate view): 220ms fade, only after the visitor's click.
- **Press:** buttons scale to 0.97, tags 0.98, card links 0.99. Hover lifts are 2px, only on devices with a mouse.
- **Not animated:** page changes, the language switch, the hero text, the 20+/500+/10+ figures, starting a video.

## Do's and Don'ts

### Do:
- **Do** put each block of content on its own slab of colour so phones show clear sections.
- **Do** vary tile sizes in bento grids and lead with a real photo.
- **Do** keep red for one action per view.
- **Do** use the tag colour of the course (yellow, green, black) wherever that course appears.
- **Do** keep Lucide icons at one stroke (2.5): 16px inline, 20px in buttons, 24px for controls.

### Don't:
- **Don't** use ruled lines (border dividers, column rules) as structure.
- **Don't** put tape strips, eyebrows or kickers above headings.
- **Don't** build a section from same-size icon cards, or nest slabs.
- **Don't** add a fourth tag colour, gradient text, glass or glow.
- **Don't** tilt cards, notes or photos, or bring back magnets: the marker stroke is the one signature.
