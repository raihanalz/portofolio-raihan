---
name: Raihan Alzahran — Studio Spec Binder
description: Tactile studio specification binder pairing milk-acetate reading sheets over seven spectral divider boards with hairline technical ledgers.
colors:
  board-yellow: "#E6B830"
  board-yellow-hover: "#D7A820"
  board-orange: "#E27532"
  board-grass: "#3B7E3A"
  board-teal: "#0F7B82"
  board-ultramarine: "#234DA0"
  board-violet: "#6143A0"
  board-sienna: "#8C472B"
  leaf-surface: "rgba(241, 241, 237, 0.915)"
  leaf-solid: "#EEEDE6"
  leaf-elevated: "rgba(255, 255, 255, 0.72)"
  white: "#FFFFFF"
  desk-ground: "#D2CFC6"
  ink: "#161614"
  ink-secondary: "#373732"
  ink-muted: "#4A4A43"
  rule: "rgba(22, 22, 20, 0.18)"
  rule-strong: "rgba(22, 22, 20, 0.42)"
  plate-well: "#1D1E21"
  stage-obsidian: "#141517"
  studio3d-stage: "#181A1E"
typography:
  display:
    fontFamily: "Barlow Condensed, Archivo, sans-serif"
    fontSize: "clamp(2.35rem, 3.2vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Barlow Condensed, Archivo, sans-serif"
    fontSize: "clamp(1.95rem, 2.6vw, 2.45rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Archivo, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "0em"
  body:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  control:
    fontFamily: "Archivo, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.05em"
    fontFeature: "tnum"
  tab:
    fontFamily: "Barlow Condensed, Archivo, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.12em"
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  leaf: "10px"
  full: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "20px"
  xl: "32px"
  2xl: "44px"
  spine-gutter: "46px"
  tab-rail: "48px"
  section-pad: "54px"
  measure-max: "1360px"
components:
  button-primary:
    backgroundColor: "{colors.board-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.board-yellow-hover}"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "{colors.leaf-elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "9px 14px"
  button-secondary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  button-secondary-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  filter-chip:
    backgroundColor: "{colors.leaf-elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "7px 12px"
  filter-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  credential-tag:
    backgroundColor: "rgba(255, 255, 255, 0.58)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "6px 11px"
  edge-tab:
    backgroundColor: "{colors.board-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.tab}"
    rounded: "{rounded.lg}"
    padding: "8px 4px 8px 8px"
    width: "48px"
  masthead:
    backgroundColor: "{colors.leaf-solid}"
    textColor: "{colors.ink}"
    height: "72px"
  card-cert:
    backgroundColor: "{colors.leaf-elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "18px"
  specimen-media:
    backgroundColor: "{colors.plate-well}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    height: "244px"
  lightbox-dialog:
    backgroundColor: "{colors.leaf-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    width: "1160px"
  studio3d-workbench:
    backgroundColor: "{colors.studio3d-stage}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    height: "480px"
---

# Design System: Raihan Alzahran — Studio Spec Binder

## Overview

**Creative North Star: "The Studio Spec Binder"**

This design system models a physical visual-designer's specification binder resting open on a studio desk. A translucent milk-acetate reading leaf—textured with faint micro-grain and edge sheen—lies over a stack of seven solid color divider boards bound along a left two-hole punch spine and indexed by stepped vertical fore-edge tabs along the right margin. The interface recedes into crisp charcoal ink and 1px hairline tables so commercial F&B posters, 3D Blender renders, documentary film stills, and verified certificates carry full visual authority from the opening viewport.

Built as a replacement visual world (`rw-manual-acetate-tab-board`) for a zero-build static portfolio, the system rejects both dark neon gradient templates and noisy Neo-Brutalist rainbow card stacks with hard offset shadows. Instead of painting cards with loud fills, color lives structurally in the active divider board beneath the sheet, the stepped fore-edge tab rail, and the single Chrome Yellow primary contact action. Switching sections or discipline filters triggers a mechanical two-frame hinge transition (`90ms steps(2, end)`) while a runtime sRGB compositor dynamically solves the milk-acetate alpha to keep reading contrast locked across every board hue.

**Key Characteristics:**
- Luminance-locked translucent milk-acetate reading leaf (`Y ≈ 0.845`) composited dynamically over seven active divider-board hues.
- Seven-step spectral progression (`Yellow → Orange → Grass → Teal → Ultramarine → Violet → Sienna`) expressed through physical fore-edge tabs on desktop and a horizontal color tab strip below `960px`.
- Four-font print-studio hierarchy pairing condensed grotesque headings, grotesque UI controls, book serif prose, and tabular monospace spec ledgers.
- 1px charcoal hairline ledgers (`0.18` internal, `0.42` structural) replacing floating card nests and decorative eyebrow kickers.
- Mechanical two-frame stepped chrome motion (`90ms steps(2, end)`) paired with calm `240ms ease-out` hover zoom strictly on artwork plates.

## Colors

A disciplined print-and-acetate palette separates structural chroma (the seven divider boards and primary CTA) from an invariant high-luminance reading ground anchored by warm charcoal ink. Note: the shipped hex values below supersede the initial planning draft, with cool and deep boards darkened slightly so white tab labels maintain WCAG AA (`≥ 4.96:1`) legibility.

### Primary
- **Chrome Yellow** (`#E6B830`): Default opening divider board (`Karya`), primary WhatsApp CTA fill, WhatsApp contact icon well, browser `theme-color`, favicon plate, and text `::selection` highlight.
- **Burnished Chrome** (`#D7A820`): Hover state fill for primary CTA buttons.

### Secondary
- **Oxide Orange** (`#E27532`): Active divider board and fore-edge tab for the `Grafis` discipline filter; paired with Print Charcoal Ink (`#161614`).
- **Binder Grass** (`#3B7E3A`): Active divider board and fore-edge tab for the `3D` discipline filter; paired with Paper White (`#FFFFFF`).
- **Deep Teal** (`#0F7B82`): Active divider board and fore-edge tab for the `Video` discipline filter; paired with Paper White (`#FFFFFF`).

### Tertiary
- **Studio Ultramarine** (`#234DA0`): Active divider board and tab for `Sertifikat`, and the global `:focus-visible` ring (`2px solid`, `3px` offset) across all interactive controls.
- **Archive Violet** (`#6143A0`): Active divider board and tab for `Tentang`.
- **Burnt Sienna** (`#8C472B`): Active divider board and tab for `Kontak`.

### Neutral
- **Milk-Acetate Translucent Leaf** (`rgba(241, 241, 237, 0.915)` default): Main reading leaf background (`--leaf-surface`); alpha is binary-searched at runtime between `0.78` and `0.96` so the composited sheet stays near `Y = 0.845` luminance over any board.
- **Composited Acetate Sheet** (`#EEEDE6` initial fallback): Opaque solved equivalent (`--leaf-solid`) applied to the sticky masthead, mobile navigation drawer, and modal lightbox dialog/sidebar; updated live alongside `--leaf-alpha`.
- **Vellum Lift** (`rgba(255, 255, 255, 0.72)`): Subtle raised translucent surface (`--leaf-elevated`) for secondary buttons, inactive filter chips, certificate plates, availability banner, and contact icon boxes.
- **Paper White** (`#FFFFFF`): Pure contrast hover surface for secondary controls and filters, certificate thumbnail matting, active inverted button/filter ink, and tab labels on dark spectral boards.
- **Studio Desk Ground** (`#D2CFC6`): Custom scrollbar track and mobile horizontal tab-strip trough.
- **Print Charcoal Ink** (`#161614`): Primary headlines, body copy, active buttons, dark tab labels, and strong interactive borders.
- **Graphite Body Ink** (`#373732`): Masthead identity metadata, resting navigation links, archive descriptions, certificate issuers, software details, contact intro copy, and footer colophon.
- **Ledger Slate Ink** (`#4A4A43`): Spec-ledger keys, archive status line, software numerals and discipline tags, profile fact labels, contact channel labels, and lightbox counters.
- **Light Ledger Hairline** (`rgba(22, 22, 20, 0.18)`): 1px internal row separators inside spec ledgers, profile facts, software ledger, mobile drawer links, and lightbox top/bottom bars.
- **Structural Hairline** (`rgba(22, 22, 20, 0.42)`): 1px section dividers, masthead bottom border, artwork frames, certificate plate borders, secondary button and filter outlines, and right binder-leaf cut edge.
- **Dark Plate Mat** (`#1D1E21`): Neutral dark backdrop behind specimen shelf and archive artwork images.
- **Lightbox Stage Black** (`#141517`): High-contrast dark viewing stage for full-resolution image zoom, interactive 3D inspection, and on-demand video playback.
- **Studio 3D Stage Charcoal** (`#181A1E`): Neutral studio charcoal canvas backing the interactive WebGL 3D turntable stage (`#studio-3d`) before and during model loading.

*(Implementation note: `--errata-vermilion: #C9351E` is declared on `:root` as a reserved errata/alert slot with no rendered consumer on the current static site, so it is excluded from active tokens.)*

### Named Rules
**The Spectral Partition Rule.** Only one divider board is active behind the milk-acetate reading leaf at a time, stepping cleanly along the seven-board wheel (Yellow → Orange → Grass → Teal → Ultramarine → Violet → Sienna) as the visitor switches disciplines or scrolls sections.

**The Luminance-Locked Acetate Rule.** Reading surfaces never tint directly to raw board colors; `solveMilkAcetate()` solves sheet alpha in `0.78–0.96` so composited luminance remains locked near `Y = 0.845`, keeping charcoal print ink above WCAG AAA/AA on every board.

**The Paired Tab Ink Rule.** Warm high-luminance boards (Chrome Yellow `#E6B830`, Oxide Orange `#E27532`) carry Print Charcoal Ink (`#161614`); cool and deep boards (Binder Grass `#3B7E3A`, Deep Teal `#0F7B82`, Studio Ultramarine `#234DA0`, Archive Violet `#6143A0`, Burnt Sienna `#8C472B`) carry Paper White (`#FFFFFF`).

## Typography

**Display Font:** Barlow Condensed (fallback: Archivo, sans-serif; self-hosted WOFF2 weights 400, 700)
**UI / Title Font:** Archivo (fallback: -apple-system, BlinkMacSystemFont, sans-serif; self-hosted variable 400–800)
**Body Font:** Source Serif 4 (fallback: Georgia, serif; self-hosted variable 400–700)
**Label / Mono Font:** JetBrains Mono (fallback: ui-monospace, monospace; self-hosted variable 400–700)

**Character:** Editorial specification manual meets commercial design studio—compressed grotesque display marks lock the architectural grid, clean neo-grotesque titles anchor controls, book serif grounds narrative descriptions, and tabular monospace enforces precision across every spec row.

### Hierarchy
- **Display** (Barlow Condensed 700, `clamp(2.35rem, 3.2vw, 3.25rem)`, `line-height: 0.94`, `-0.015em`, uppercase; `1.55rem` single-line `≤640px`): Site masthead title (`h1`).
- **Headline** (Barlow Condensed 700, `clamp(1.95rem, 2.6vw, 2.45rem)`, `line-height: 1`, `-0.01em`, uppercase): Major binder section titles (`h2`: `Karya Pilihan`, `Studio 3D Interaktif`, `Sertifikat & Pelatihan`, `Tentang & Keahlian`, `Hubungi Saya`).
- **Title** (Archivo 700, `1.375rem` / `22px`, `line-height: 1.22`–`1.25`): Archive plate titles, certificate headings, sub-headings, and lightbox titles (`h3`); compact specimen shelf titles step down to `1.02rem`, software titles to `1.0625rem`, and contact values to `1.125rem`.
- **Body** (Source Serif 4 400, `1.0625rem` / `17px`, `line-height: 1.62`–`1.66`): Biography (`max-width: 62ch`) and contact intro (`max-width: 48ch`); secondary archive/lightbox descriptions sit at `0.96875rem` (`1.56`–`1.58`) and software details at `0.98rem` (`1.55`).
- **Control** (Archivo 600–700, `0.8125rem`–`0.9375rem`, `+0.03em`–`+0.05em` on uppercase buttons/links): Primary and secondary buttons, discipline filter chips, masthead navigation links (`0.9375rem` sentence case), and inline work detail links.
- **Label** (JetBrains Mono 500–700, `0.75rem` / `12px`, `+0.05em`, `font-variant-numeric: tabular-nums`): Spec-ledger values, specimen index tags (`GR-04`), video duration badges (`06:32`), credential tags, profile/contact labels, and lightbox counters (`0.78rem`; archive status and software numerals `0.8125rem`; vertical spine colophon `0.6875rem`).
- **Tab** (Barlow Condensed 700, `0.9rem`, `line-height: 1`, `+0.12em`, uppercase; mobile `0.875rem`, `+0.08em`): Vertical-rl right fore-edge divider tabs and horizontal mobile tab strip.

### Named Rules
**The Four-Voice Register Rule.** Each typeface owns a single semantic job—Barlow Condensed for uppercase structural landmarks and fore-edge tabs, Archivo for titles and interactive controls, Source Serif 4 for editorial descriptions and biography, and JetBrains Mono with tabular numerals for indices, counts, and hairline spec ledgers.

## Layout

Desktop frames the entire document inside a physical open-binder shell (`padding: 8px 48px 8px 0`) revealing an `8px` top/bottom color-board bleed and a `48px` right fore-edge tab rail (`--tab-rail-w: 48px`). Inside the milk-acetate leaf, a fixed `46px` left bound margin (`--spine-gutter-w: 46px`) houses two `20px` punched holes (`46vh` vertical span, `300px`–`460px` clamped) and a rotated vertical colophon, while page content centers inside a `1360px` maximum measure (`32px` desktop horizontal padding).

Sections maintain a crisp `42px` top / `54px` bottom vertical rhythm (`96px` `scroll-margin-top` to clear the `72px` sticky masthead cleanly) separated by 1px structural hairlines. The opening first-viewport specimen shelf uses an aspect-proportional 5-column grid (`0.88fr 0.88fr 1.24fr 1.32fr 1.32fr`, `16px` gap, `244px` uniform plate height) so `4:5` posters sit natively beside `16:9` interactive 3D architecture plates (`Temple Workshop`, `LSPD Vinewood HQ`) and documentary plates without destructive cropping. Below, the 16-work archive uses a 6-column CSS grid (`30px` row / `24px` column gap) where vertical/square plates span 2 columns and `16:9` wide plates span 3 columns; discipline filters dynamically re-proportion the grid (`grafis`: 3-up + 2/4 asymmetric row; `3d`: symmetric 3×3 9-item grid at `4:3`; `video`: matched 2-up at `16:10`). Directly below the archive sits the **Studio 3D Interaktif** workbench (`minmax(0, 1.45fr) minmax(300px, 0.85fr)`, `28px` gap) pairing a `480px` live Three.js WebGL turntable stage with a 6-model hairline selector and technical spec ledger. Certificates arrange in a 2-column grid (`28px` gap), while Tentang and Kontak share an asymmetric `5fr / 7fr` editorial spread (`44px` gap).

**Responsive Breakpoints:**
- **`≤1180px` (`lg`):** Specimen shelf reflows to 3 equal columns (`230px` media height); certificate plates stack thumbnail over metadata (`1fr`).
- **`≤960px` (`md`):** Physical spine gutter and right tab rail collapse (`0px`, `display: none`); the outer square `.binder-shell` carries a `4px solid var(--board-active)` top band above the `60px` masthead; the horizontal `.mobile-tab-strip`, drawer toggle, and `.mobile-shelf-bar` activate; all archive filter views normalize to 2 columns; the Studio 3D workbench, certificates, about spread, contact grid, and lightbox dialog stack to 1 column; inner horizontal padding tightens to `20px`.
- **`≤640px` (`sm`):** Inner padding tightens to `16px`; masthead height drops to `56px` with a shortened `"WhatsApp"` CTA label; the specimen shelf converts into a horizontal `scroll-snap-type: x mandatory` rail (`84%` card width, `280px` tall); archive plates stack to 1 column (`24px` gap); software ledger condenses from 3 columns (`36px 195px 1fr`) to 2 (`32px 1fr`); section padding tightens to `32px 0 38px`.

### Named Rules
**The Uncropped Aspect Rule.** Artwork containers match or contain the piece's natural proportion (0.88fr portrait posters alongside 1.24fr–1.32fr widescreen renders in the opening shelf; 4:5 portraits, 16:9 widescreen plates, and `object-fit: contain` wells for square 3D electronics and 9:16 vertical video) rather than forcing uniform square crops.

## Elevation & Depth

Depth is physical and paper-thin rather than glossy or drop-shadow-heavy: the binder rests flat on a single optical plane with tight, directional paper-contact shadows distinguishing the translucent leaf edge from the colored board beneath, recessed circular shadows carving out the two punch holes, and a deep ambient shadow reserved exclusively for the modal lightbox. Surfaces never use Neo-Brutalist hard offset shadows or glassmorphic blur filters; micro-texture comes from a faint `4.5%` inline SVG `fractalNoise` grain and directional right-edge sheen on the reading leaf.

### Shadow Vocabulary
- **Leaf Edge** (`box-shadow: inset -2px 0 0 rgba(255, 255, 255, 0.52), 4px 0 10px rgba(22, 22, 20, 0.16)`): Cut right edge of the milk-acetate reading leaf casting a soft cast shadow over the exposed divider board.
- **Leaf Hinge Peak** (`box-shadow: inset -2px 0 0 rgba(255, 255, 255, 0.7), 8px 0 16px rgba(22, 22, 20, 0.22)`): Transient frame `0%` shadow during the `90ms steps(2, end)` leaf-hinge kick on tab switches.
- **Punch Well** (`box-shadow: inset 2px 2px 4px rgba(22, 22, 20, 0.44), 0 1px 0 rgba(255, 255, 255, 0.65)`): Recessed circular die-cut holes in the left spine revealing the live `--board-active` color underneath.
- **Tab Rest** (`box-shadow: inset 4px 0 6px rgba(22, 22, 20, 0.18), 0 1px 2px rgba(22, 22, 20, 0.14)`): Inactive fore-edge tabs tucked `6px` beneath the reading leaf.
- **Tab Active** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 2px 2px 8px rgba(22, 22, 20, 0.22)`): Active fore-edge tab extended flush (`margin: 2px 0`) with the cut leaf edge.
- **Button Rest** (`box-shadow: 0 1px 2px rgba(22, 22, 20, 0.14)`): Subtle tactile lift on the Chrome Yellow primary CTA.
- **Plate Rest** (`box-shadow: 0 2px 6px rgba(22, 22, 20, 0.08)`): Mounted print weight under specimen shelf and archive artwork plates (`0.10` alpha on portrait frame).
- **Lightbox Modal** (`box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45)`): High-elevation dialog floating over the `rgba(20, 20, 18, 0.86)` dimmed studio scrim.

### Named Rules
**The Stepped Mechanical Hinge Rule.** Interface chrome (board color swaps, binder-leaf hinge kick, tab extensions, button presses, filter toggles) transitions in two crisp frames (`90ms steps(2, end)`) like cardstock turning on metal rings; smooth easing (`240ms ease-out`) is reserved exclusively for subtle hover zoom on photographic plates.

## Shapes

The form language mirrors die-cut stationery and trimmed photographic prints—crisp, restrained corner radii paired with uniform 1px ink borders rather than soft pill clouds:

- **Micro tags (`3px` radius):** Specimen index badges (`GR-04`), video play/duration pills, and inner lightbox media edges.
- **Controls & frames (`4px` radius):** Primary and secondary buttons, filter chips, credential tags, mobile drawer toggle, certificate thumbnail mats, contact icon squares (`40×40px`), and lightbox close button (`36×36px`).
- **Compact strips (`5px` radius):** Mobile horizontal divider tabs and the availability banner.
- **Artwork & card plates (`6px` radius):** Specimen media frames, archive plate triggers, portrait frame, and certificate plate cards.
- **Fore-edge tabs & modal (`8px` radius):** Right-rounded stepped divider tabs (`border-top-right-radius: 8px; border-bottom-right-radius: 8px`, left border omitted to tuck under the leaf) and the modal lightbox shell.
- **Binder reading leaf (`10px` radius):** Top-right and bottom-right outer sheet corners (`9px` nested on the sticky masthead top-right), squared along the left bound spine.
- **Circular die-cuts (`50%` / `999px`):** Left spine `20px` punch holes, `7px` punch-dot indicators inside filter chips, and scrollbar thumbs.

### Named Rules
**The Hairline Ledger Rule.** Structured metadata—specimen specs, archive indices, certificate details, profile facts, software disciplines, and contact rows—is separated by 1px charcoal hairlines (`rgba(22, 22, 20, 0.18)` internal, `0.42` structural) rather than nested floating cards or pill clusters.

## Components

Every interactive surface feels tactile, crisp, and ink-bordered—closer to tabbed architectural stationery than generic SaaS chrome.

### Buttons
- **Shape:** Crisp rectangular stationery cut (`4px` radius, 1px solid border).
- **Primary:** Chrome Yellow (`#E6B830`) fill, Print Charcoal Ink (`#161614`) text and border, Archivo 700 uppercase (`0.875rem`, `+0.04em`), `10px 18px` padding, subtle `0 1px 2px` lift; inline arrow SVG (`15px`).
- **Hover / Active / Focus:** Hover darkens fill to Burnished Chrome (`#D7A820`) with `-1px` vertical shift (`90ms steps(2, end)`); active depresses `+1px`; `:focus-visible` renders a `2px solid #234DA0` ring at `3px` offset.
- **Secondary:** Vellum Lift (`rgba(255, 255, 255, 0.72)`) fill, structural hairline border (`rgba(22, 22, 20, 0.42)`), Archivo 600 uppercase (`0.8125rem`, `+0.03em`), `9px 14px` padding; hover lifts to pure `#FFFFFF` with `#161614` border; active inverts to `#161614` fill and `#FFFFFF` ink.

### Chips
- **Discipline Filter Chips:** Tactile toggle buttons (`4px` radius, `7px 12px` padding, Vellum Lift fill, structural hairline border) housing a `7px` circular punch-hole indicator, Archivo 600 label (`0.8125rem`), and JetBrains Mono tabular count (`0.75rem`). Hover turns pure `#FFFFFF` with `#161614` border; active (`aria-pressed="true"`) inverts to `#161614` background and `#FFFFFF` ink while filling the `7px` punch dot with the live `--board-active` hue.
- **Credential Tags:** Inline verification links (`4px` radius, `6px 11px` padding, `rgba(255, 255, 255, 0.58)` fill, structural hairline border, JetBrains Mono `0.75rem`) linking directly to `#sertifikat`; hover crisps to `#FFFFFF` fill and `#161614` border.

### Cards / Containers
- **Specimen Lead & Archive Plates:** Frameless editorial columns anchored by a top structural hairline (`14px` top padding on archive plates), containing a `6px`-rounded dark plate well (`#1D1E21`, `1px` border, `0 2px 6px` shadow), corner mono index badge (`GR-04`, `3D-01`), Binder Grass `3D · 360°` / `3D · Putar 360°` interactive badge (`#3B7E3A`, white ink) or dark video duration badge (`06:32`), Archivo title, optional Source Serif 4 description, hairline `spec-ledger` rows, and an underlined uppercase trigger button (`Lihat detail` / `Putar 3D interaktif` / `Putar video`). Plate containers nudge `-2px` to `-3px` on hover in `90ms steps(2, end)` while inner images scale smoothly (`1.025–1.03`, `240ms ease-out`).
- **Studio 3D Interaktif Workbench:** Two-column interactive inspection bench (`1.45fr / 0.85fr`) pairing a `480px` (`310px ≤640px`) Three.js WebGL turntable stage (`#181A1E`, `6px` radius, `1px` structural border, lazy-loaded via IntersectionObserver or click, with procedural `RoomEnvironment` IBL, ACESFilmic tone mapping, interior inside-atrium camera presets for `Corporate HQ Atrium` & `Los Santos City Hall`, and `Auto-Putar` / `Wireframe` / `Reset Sudut` / `Layar Penuh` controls) beside a 6-model hairline selector list with studio poster thumbnails, Binder Grass active indicator dot, editorial description, and technical spec ledger (`Tipe`, `Poligon`, `Dimensi`, `Ukuran GLB`, `Software`).
- **Certificate Plates:** Enclosed 2-column horizontal plates (`230px` thumbnail column + flexible body, `18px` padding, `6px` radius, Vellum Lift fill, 1px structural border) framing a `4:3` white-matted document zoom trigger beside Archivo title, serif issuer, and a bottom-aligned hairline metadata ledger; stacks to 1 column below `1180px`.

### Navigation
- **Sticky Binder Masthead:** Full-width `72px` (`60px ≤960px`, `56px ≤640px`) opaque solved-acetate bar (`--leaf-solid`) with 1px bottom structural border. Carries condensed uppercase `h1`, vertical-hairline-separated mono metadata (`DKV · Bogor · Ex-PKL NACO Jakarta`), five Archivo 600 section links (`Karya`, `Studio 3D`, `Sertifikat`, `Tentang`, `Kontak`) with `2px solid #161614` active/hover bottom underlines, and the primary WhatsApp CTA. Below `960px`, collapses nav links into a flush expandable drawer (`38×38px` menu button) and adds a scrollable horizontal color tab strip.
- **Fore-Edge Spectral Divider Tabs:** Fixed `54px` right rail housing seven vertical-rl stepped buttons (`Karya`, `Grafis`, `3D`, `Video`, `Sertifikat`, `Tentang`, `Kontak`) weighted by `flex: 1.5 / 1.2 / 1` (`xl / lg / md`), `8px` right corners, colored by the seven-board spectral wheel. Inactive tabs tuck `6px` inward; hover nudges `4px` right; active tab extends flush (`margin-left: 0; margin-right: 0`) with boosted shadow and `aria-current="true"`.

### Accessible Binder Lightbox
- **Layout & Behavior:** Fixed modal overlay (`rgba(20, 20, 18, 0.86)` scrim) housing a `1160px`-max 2-column dialog (`1fr / 316px`, `8px` radius, `1px solid #161614` border, `0 24px 60px` shadow): a dark obsidian media stage (`#141517`) displaying contained full-res images, live interactive WebGL 3D GLB viewports (with `Auto-Putar`, `Wireframe`, `Reset Sudut` controls and automatic background-stage pause/GPU disposal), or on-demand `<video controls playsinline>` beside an opaque `--leaf-solid` metadata sidebar with mono counter (`3D-01 · 04 / 16`), `36×36px` close button (hover fills Chrome Yellow), title, serif description, dynamic hairline spec rows, and equal-width `Sebelumnya / Berikutnya` secondary buttons. Traps `Tab` focus, closes on `Escape` or backdrop click, navigates on `ArrowLeft` / `ArrowRight`, disposes WebGL resources and pauses video on close, and restores focus to the opener.

## Do's and Don'ts

### Do:
- **Do** keep the milk-acetate reading leaf locked to the `Y ≈ 0.845` luminance band via `solveMilkAcetate()` whenever a divider board changes, and mirror the solved opaque hex to `--leaf-solid` on the sticky masthead, mobile drawer, and lightbox sidebar.
- **Do** pair every spectral divider tab with its contrast-verified ink (`#161614` on Chrome Yellow and Oxide Orange; `#FFFFFF` on Binder Grass, Deep Teal, Studio Ultramarine, Archive Violet, and Burnt Sienna).
- **Do** route all binder chrome transitions (board swaps, leaf hinge kick, tab extensions, buttons, filters) through `90ms steps(2, end)` and collapse durations to `0.01ms` under `prefers-reduced-motion: reduce`.
- **Do** preserve `font-variant-numeric: tabular-nums` on all JetBrains Mono indices (`GR-04`, `01 / 10`), filter counts, durations (`06:32`), and hairline spec ledger values.
- **Do** open sections and specimen plates directly on their headings (`h2`, `h3`) and artwork without decorative eyebrow kickers above titles.
- **Do** frame all interactive focus targets with the global `2px solid #234DA0` (`--board-ultramarine`) ring at `3px` offset and preserve keyboard focus trapping in modal dialogs.

### Don't:
- **Don't** place raw saturated divider-board fills directly behind long-form serif copy or hairline spec tables; saturated colors belong on the outer board, fore-edge tabs, mobile tab strip, primary CTA fill, and active filter punch-dot.
- **Don't** apply Neo-Brutalist hard offset shadows, multi-colored card borders, or glowing gradients; elevation in this binder is soft paper contact (`0 2px 6px`, `4px 0 10px`) and 1px charcoal hairlines.
- **Don't** substitute smooth ease or spring curves on tab switches, filter toggles, or board changes—keep `240ms ease-out` strictly on artwork image hover zoom.
- **Don't** add invented eyebrow kickers above section headings, emoji/glyph icons in place of `stroke="currentColor"` inline SVGs, or system display faces on page surfaces.
- **Don't** crop square (`Remote Epson`) or vertical `9:16` (`Coyo Dessert`) works into mismatched fill frames; use `object-fit: contain` matting or proportional aspect containers (`4:5`, `16:9`).
