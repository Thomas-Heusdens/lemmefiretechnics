---
name: Lemme Fire Technics
description: Fire-safety and first-aid training by a Brussels professional firefighter, laid out as the station's duty board.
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
    fontSize: "clamp(1.9rem, 4.6vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1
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
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.04em"
    fontVariation: "'wdth' 75"
rounded:
  tag: "3px"
  field: "2px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "40px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.marker-red}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.tag}"
    padding: "8px 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.marker-red-deep}"
  button-ink:
    backgroundColor: "{colors.tape-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.tag}"
    height: "52px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.tape-ink}"
    rounded: "{rounded.tag}"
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
  field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.tape-ink}"
    rounded: "{rounded.field}"
    padding: "11px 14px"
---

# Design System: Lemme Fire Technics

## Overview

**Creative North Star: "Le Tableau de Garde"**

The site is the duty board that hangs in every Belgian fire station: an enamelled white board, ruled with black vinyl tape, courses posted on it as magnetic tags, photos and notes held by round magnets, and the sergeant's red dry-erase marker circling what matters. It is a working object, not a theme: information is ruled into columns and rows, everything is legible at arm's length, and nothing glows.

It replaced a dark page of flame gradients and glow badges. The board keeps the firefighter present through real photos, tape and tags while reading as calm and credible to a company's prevention adviser. Density is moderate: big condensed headings, generous rules, body text at a comfortable measure.

**Key Characteristics:**
- Light enamel ground, black tape structure, aluminium frame top and bottom.
- One condensed grotesque for display and its normal width for text.
- Exactly three tag colours plus black; red is the marker, not a fourth tag.
- Photos are prints pinned by magnets; notes are white paper pinned the same way.
- Red marker strokes annotate, drawn once as they scroll into view.

## Colors

A white-board palette: enamel, ink and aluminium carry the page; three flat tag colours sort the courses; one red does the pointing.

### Primary
- **Marker Red** (marker-red): the one active thing per view: the main call to action (contact, enrol, send), the selected gallery filter, focus on form fields, and the hand-drawn marker strokes. Hover deepens to Marker Red Deep.

### Secondary
- **Fire-Team Yellow** (tag-yellow): tags for the Équipier de Première Intervention course and its levels, always with ink text.
- **First-Aid Green** (tag-green): tags for Aide Médicale Urgente, with white text (darkened from a signage green to keep 5:1 contrast).

### Neutral
- **Board Enamel** (board-enamel): the page ground everywhere.
- **Deep Enamel** (board-enamel-deep): one alternate band (the home "Ce que j'offre" section) to break the long board.
- **Tape Ink** (tape-ink): text, tape strips, rules, the firefighter tag, ink buttons.
- **Ink Secondary / Ink Muted** (ink-secondary, ink-muted): body copy and fine print.
- **Aluminium Light** (aluminium-light) with **Aluminium Edge** (aluminium-edge) as its bottom hairline: header and footer strips, the mobile action bar.
- **Paper White** (paper-white): print borders, pinned notes, form sheet, cookie sheet.

### Named Rules
**The One Red Rule.** In any view, red marks one action (plus the marker strokes that point at it). Secondary buttons are ink or outlined ink; the header contact button is ink because the hero carries the red one.

**The Three Tags Rule.** Yellow is the fire team, green is first aid, black is firefighter modules. No fourth tag colour, no gradients.

## Typography

**Display Font:** Archivo variable, condensed to 68% width (self-hosted woff2 in public/fonts, latin and latin-ext; nothing loads from Google)
**Body Font:** Archivo at normal width

**Character:** Condensed caps like the printed headers on a duty board, set heavy and tight; the same family at normal width keeps body text plain and easy to read on a phone.

### Hierarchy
- **Display** (800, condensed, clamp 2.9rem to 5.9rem, line-height 0.92, uppercase): page H1s. The last word may carry a red marker underline.
- **Headline** (800, condensed, clamp 1.9rem to 3.25rem, uppercase, white on a black tape strip): every section H2.
- **Title** (800, condensed, 1.75rem to 2.4rem, uppercase): course names, column heads, level names, note titles.
- **Body** (400, 1.0625rem to 1.25rem, line-height 1.6): descriptions, kept at 48 to 64ch.
- **Label** (700, 75% width, 0.875rem, 0.04em, uppercase): form labels, data labels (Durée, E-mail), button text.

### Named Rules
**The Tape Heading Rule.** A section heading is a strip of black tape with white condensed caps. Never put an eyebrow or kicker above a heading; tags and meta lines go under it.

**The Tabular Rule.** Durations, counts, sessions per week, phone numbers and module numbers use tabular figures.

## Layout

One continuous board, max width 80rem, with 20px gutters on phones, 32px on small tablets, 40px on desktop. Sections are separated by 3px ink rules and about 96px of space (64px on phones). Content is laid out as board columns: two or three columns divided by 3px vertical rules on desktop, stacking with horizontal rules on phones. List pages are rows, not card grids: a pinned print on the left (4 or 5 of 12 columns), the content on the right, a 3px rule under each row. The header is 64px on phones and 80px from 768px; the full desktop nav appears from 1024px, below that a full-height board menu. Level pages keep a fixed aluminium action bar at the bottom on phones.

## Elevation & Depth

Flat surfaces, with depth only where a real object sits on the board: tags, prints, notes and magnets. Rules and tape are flat. Shadows always carry an offset and a blur; there is no glow and no zero-blur block shadow.

### Shadow Vocabulary
- **Tag edge** (`0 1px 0 rgba(0,0,0,.35), 0 2px 4px rgba(0,0,0,.12)`): magnetic tags at rest.
- **Tag lifted** (`0 1px 0 rgba(0,0,0,.2), 0 10px 16px -6px rgba(0,0,0,.3)` with translateY(-2px)): a linked tag under the pointer.
- **Print** (`0 1px 2px rgba(0,0,0,.16), 0 12px 24px -10px rgba(0,0,0,.35)`): photo prints and pinned paper.
- **Magnet** (inset 3px ring plus `0 1px 1px` and `0 3px 6px` drops): the round magnets.

### Named Rules
**The Real Object Rule.** Only things that would physically sit on a board get a shadow. Prints may tilt by up to about 1.2 degrees; text panels never do.

## Shapes

Nearly square: 3px radius on tags and buttons, 2px on fields, square tape strips, perfectly round magnets. Prints are rectangles with a 7px white border. Borders are ink at 2px (fields, segmented language switch, form sheets) or 3px (rules, modal frames).

## Components

### Buttons
- **Shape:** nearly square (3px), at least 48px tall; condensed uppercase label at 72% width.
- **Primary (red):** the single main action per view. Hover: Marker Red Deep. Pressed: moves down 1px.
- **Ink:** solid black for secondary navigation actions (Voir les formations, Voir les détails, header Contact).
- **Line:** a 2px ink outline that fills black on hover; for tertiary actions and social links.
- **Focus:** a 3px ink outline offset by 3px (fields: 3px red outline).

### Chips (tags)
- **Style:** flat yellow, green or black tags with condensed uppercase name and a small normal-width meta line (levels, duration).
- **State:** linked tags lift 2px on hover. A gallery filter shows white when off and red when selected (the selected tag is the view's red).

### Cards / Containers
- **Prints:** photos in a white 7px frame, held by one or two magnets on the top edge, slight tilt.
- **Pinned notes:** white paper with one magnet, for asides (goals of a level, the China note, the firefighter disclaimer, authenticity of certificates).
- No rounded content cards; lists are ruled rows.

### Inputs / Fields
- **Style:** white field, 2px ink border, 2px radius, condensed uppercase label above.
- **Focus:** 3px red outline; caret is red.
- **Success / Error:** a 2px green or red bordered line with an icon, announced politely.

### Navigation
- **Style:** aluminium strip; logo with "Lemme Fire Technics" in condensed caps (two lines on phones); links in condensed caps; the active link gets a red marker underline; FR / NL / EN as a segmented ink control; Contact as an ink button.
- **Mobile:** a full-height board panel with 40px condensed links separated by tape rules, the course categories as tags, and the red Contact button.

### Marker strokes (signature)
Red SVG strokes (underline, loop, arrow) drawn in the prerendered HTML. After load, strokes still below the fold are hidden and wipe in once, in the pen's direction, when they enter view; never with reduced motion. Used on the H1's last word, the active nav item, the arrow note pointing at the hero's contact button, and the loop around a page's closing contact button.

## Do's and Don'ts

### Do:
- **Do** make each section heading a black tape strip, and put tags and meta lines under headings.
- **Do** post courses and levels as tags in their category colour (yellow, green, black).
- **Do** show real photos as pinned prints with magnets.
- **Do** keep red for one action per view and the marker strokes around it.
- **Do** use tabular figures for durations and counts.

### Don't:
- **Don't** bring back dark gradient backgrounds, gradient text, glow badges or glass panels.
- **Don't** add a fourth tag colour or use red as a category colour.
- **Don't** place an eyebrow, kicker or tag above a heading.
- **Don't** build pages from same-size rounded cards; use ruled rows and board columns.
- **Don't** imitate textures (brushed metal, enamel noise) with CSS; the materials stay flat.
