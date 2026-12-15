---
name: Faculty Directory
description: A multi-university faculty and staff directory in the institutional register of a major university's people finder.
colors:
  navy-900: "#0b2545"
  navy-800: "#13315c"
  navy-700: "#1d4e89"
  navy-600: "#2a64a8"
  gold: "#f2b632"
  gold-hover: "#e2a417"
  surface: "#ffffff"
  ground: "#e8eef5"
  ground-2: "#dbe5f1"
  tag-wash: "#e6eef8"
  line: "#c9d6e6"
  line-strong: "#9fb3cc"
  band-text: "#c9d8ec"
  ink: "#14243a"
  ink-2: "#4a5d75"
typography:
  display:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.875rem, 1.4rem + 1.6vw, 2.625rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.5vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline-admin:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-card:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.55
  label-tag:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.55
  label-column:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    lineHeight: 1.55
    letterSpacing: "0.05em"
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.625rem"
  xl: "0.75rem"
  xxl: "1rem"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  panel: "1.25rem"
  lg: "1.5rem"
  xl: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
  button-primary-hover:
    backgroundColor: "{colors.navy-900}"
    textColor: "{colors.surface}"
  button-search:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy-900}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1.5rem"
  button-search-hover:
    backgroundColor: "{colors.gold-hover}"
    textColor: "{colors.navy-900}"
  button-outline-primary:
    backgroundColor: "transparent"
    textColor: "{colors.navy-700}"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
  button-outline-primary-hover:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.surface}"
  button-outline-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
  button-outline-secondary-hover:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.navy-900}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1rem"
  nav-bar:
    backgroundColor: "{colors.navy-900}"
    textColor: "{colors.surface}"
    padding: "0.75rem 0"
  nav-link:
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
  search-band:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.surface}"
    typography: "{typography.display}"
    padding: "3rem 0 3.25rem"
  filter-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "1.25rem 1.25rem 1.5rem"
  filter-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.75rem"
  filter-chip-hover:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.navy-900}"
  tag:
    backgroundColor: "{colors.tag-wash}"
    textColor: "{colors.navy-800}"
    typography: "{typography.label-tag}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.7rem"
  tag-link-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.navy-900}"
  faculty-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "1.5rem"
  avatar-initials:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.navy-800}"
    rounded: "{rounded.circle}"
    size: "4.75rem"
  profile-band:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.surface}"
    typography: "{typography.headline}"
    padding: "1.5rem 0 2.5rem"
  pagination-active:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    width: "2.5rem"
  site-footer:
    backgroundColor: "{colors.navy-900}"
    textColor: "{colors.band-text}"
    typography: "{typography.body-sm}"
    padding: "1.25rem 0"
---

# Design System: Faculty Directory

## Overview

**Creative North Star: "The Registrar's Front Desk"**

This is the people directory a well-run university ships: a navy institutional shell, a white search-and-results workspace on a cool blue-grey ground, and nothing that competes with the job of finding a person. It works in the category's own vocabulary on purpose (top bar, search band, filter panel, card grid, profile with a contact sidebar) and earns its quality through precision rather than novelty: every filter labeled, every card aligned to the same internal axis, every count visible, every empty result offering a way out.

Density is moderate and even. One sans family carries every role; hierarchy comes from weight (400 / 600 / 650 / 700) and size, with navy doing the emphasis work that a second typeface or a bright accent would do elsewhere. A single warm gold is held back for the one action the whole public side exists for (Search) and for the designation line on a profile header. Bootstrap 5 is the component substrate, retuned through its own CSS variables rather than replaced.

People are shown as circles: a photo when one exists, a pale navy initials disc when it does not. Tags, chips and choices are pills. Containers are gently rounded white cards with a hairline border that stay flat at rest.

**Key Characteristics:**
- Navy frame (top bar, search/profile bands, footer); white cards on a pale blue-grey ground for content.
- One typeface, Source Sans 3, self-hosted as a variable font.
- Gold reserved for the primary search action and profile designation on navy.
- Flat cards with 1px hairlines; lift and shadow appear only on hover or focus.
- Circles mean people; pills mean taxonomy; 12px-rounded rectangles mean containers.
- Visible 3px navy focus outlines everywhere; tabular numerals for counts, pages and phone numbers.

## Colors

A restrained cool palette: a four-step institutional navy, blue-grey neutrals tinted toward the same hue, and one warm gold.

### Primary
- **Institutional Navy** (navy-900): The outermost shell. Top navigation bar, footer, heading color on light ground, the `theme-color` of the browser chrome, and the hover/active state of every navy button.
- **Search-Band Navy** (navy-800): The working navy. The search band and profile band behind the page title, primary buttons, active pagination, selected choice pills, initials text, and tag text.
- **Link Navy** (navy-700): Links, faculty designations on cards, the result count, outline-button text. Readable at body size on white (8.4:1).
- **Focus Blue** (navy-600): The focus outline and the focused-field border; its 35% tint is the focus ring around inputs and buttons.

### Secondary
- **Commencement Gold** (gold): The Search button, the search box's focus outline on the navy band, and the designation line in a profile header. Text set on it is navy-900 (8.4:1).
- **Pressed Gold** (gold-hover): Hover and active state of the Search button only.

### Neutral
- **Paper White** (surface): Cards, filter panel, profile sections, inputs, chips, admin header band.
- **Blue-Grey Ground** (ground): The page canvas behind all content cards; also the scrollbar track.
- **Deeper Ground** (ground-2): Initials avatar fill, hover fill for chips, outline-secondary buttons and choice pills, pagination hover.
- **Tag Wash** (tag-wash): Fill for expertise, course and interest tags.
- **Hairline** (line): Card, panel, chip, table and input borders; the 1px ring around avatars.
- **Strong Hairline** (line-strong): Hover border for cards, chips and tags; outline-button borders; the dashed empty-state border; scrollbar thumb.
- **Band Text** (band-text): Secondary text on navy: the search lede, back link, profile organization line, footer text.
- **Ink** (ink): Body text.
- **Muted Ink** (ink-2): Secondary text: filter labels, organization lines on cards, table column labels, chip labels, contact icons (5.8:1 on ground, 6.7:1 on white).

### Named Rules
**The Navy Shell Rule.** Navy frames the page (bar, band, footer); content never sits directly on navy except the page title block. Content lives on white cards over the blue-grey ground.

**The One Gold Rule.** Gold appears only on navy: the Search button, the search focus outline, and the profile designation. It is never used for text or borders on white or ground, where it fails contrast.

## Typography

**Display Font:** Source Sans 3 (with system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Source Sans 3 (same stack)

**Character:** A humanist sans with institutional plainness: legible at small sizes in dense lists, firm at 700 for titles. Headings get a slight negative tracking (-0.01em), balanced wrapping, and navy-900 color.

### Hierarchy
- **Display** (700, clamp(1.875rem → 2.625rem), 1.2): The search band title, one per directory page, white on navy.
- **Headline** (700, clamp(1.75rem → 2.5rem), 1.2): A faculty member's name in the profile band. Admin page titles use a fixed 1.75rem at 650 (1.5rem under 576px).
- **Title** (650, 1.25rem, 1.2): Section headings inside cards: Contact, Courses taught, result count line.
- **Card Title** (650, 1.1875rem): Faculty name on a directory card, navy-900, underlined on card hover.
- **Body** (400, 1.0625rem, 1.55): Default text. Search lede is 1.125rem capped at 60ch; empty-state copy caps at 46ch.
- **Body Small** (400, 0.9375rem, 1.4): Department and university lines on cards, chips, breadcrumbs, footer.
- **Label** (600, 0.875rem): Visible form labels above every filter select, in muted ink.
- **Tag** (600, 0.8125rem): Tag pills; 0.9375rem on profile pages.
- **Column Label** (650, 0.8125rem, 0.05em, uppercase): Admin table column headers only.

### Named Rules
**The One Family Rule.** Source Sans 3 sets everything. Hierarchy is made with weight, size and navy, never with a second face.

**The Tabular Count Rule.** Result counts, pagination and phone numbers use tabular numerals so figures do not jitter as they change.

## Layout

A `container-xl` (max 1320px) column centered across all pages, on Bootstrap's 12-column grid with breakpoints at 576 / 768 / 992 / 1200px.

- **Directory:** navy search band (3rem top, 3.25rem bottom; 2rem / 2.25rem under 576px) with the search field capped at 46rem; then a filter panel whose five labeled selects share one row on large screens and wrap to two-up then one-up; then a result line (count plus removable chips); then a card grid of 4 / 3 / 2 / 1 columns (xl / lg / sm / xs) with 1rem gutters, 1.5rem from lg up. Under 768px the filter body collapses behind a "Filters" button showing the active count.
- **Profile:** navy profile band with avatar (8rem) beside name; below, an 8/4 split with sections left and a Contact card right on large screens; on phones the Contact card comes first and the header stacks the avatar (6rem) above the name.
- **Admin:** white header band with breadcrumb, title and actions; tables in a rounded card; forms with a sticky side panel that becomes static under 576px.
- **Rhythm:** 0.25 / 0.5 / 1 / 1.5 / 3rem steps, with 1.25rem filter-panel padding and 1.5rem card padding. Page body uses 1.5rem vertical padding, 3rem from lg.
- **Mobile cards** switch from centered stacks to a row: 3.5rem avatar left, text left-aligned, 1.1rem padding.

## Elevation & Depth

Flat by default, with tonal layering (white card on blue-grey ground, inside a navy frame) doing the structural work. Shadows are navy-tinted, soft, and appear only on things that float or respond.

### Shadow Vocabulary
- **Search float** (`box-shadow: 0 6px 20px rgba(4, 16, 33, .25)`): The search field on the navy band, so it reads as the page's one instrument.
- **Card lift** (`box-shadow: 0 10px 24px -8px rgba(11, 37, 69, .22)`): Faculty card on hover or focus-within, together with a 2px rise and a strong-hairline border.
- **Menu** (`box-shadow: 0 8px 24px rgba(11, 37, 69, .14)`): Dropdown menus.
- **Auth card** (`box-shadow: 0 16px 40px -16px rgba(11, 37, 69, .25)`): The admin sign-in card, the one card that is lifted at rest.
- **Avatar ring** (`box-shadow: 0 0 0 1px #c9d6e6`): A hairline outside the 2-3px white border on avatars.
- **Focus ring** (`box-shadow: 0 0 0 .25rem rgba(42, 100, 168, .35)`): Fields and buttons on focus.

### Named Rules
**The Flat-At-Rest Rule.** Content cards are flat with a 1px hairline at rest. Shadow and the 2px lift are a response to hover or focus, never a default.

## Shapes

Three shape families, each with one meaning:

- **Circles (50%) are people.** Avatars only: photos and initials discs, in four sizes (2.5rem, 4.75rem, 6rem, 8rem), ringed in white plus a hairline.
- **Pills (999px) are taxonomy and selection.** Tags, removable filter chips, and admin choice toggles.
- **Rounded rectangles are containers and controls.** 0.75rem for cards, panels and the empty state; 1rem for the sign-in card; 0.625rem for the search field; 0.5rem for inputs, buttons and the choice box; 0.375rem for nav links and page buttons.

Borders are 1px solid hairlines throughout. The empty state is the one dashed border, signalling an absence rather than a container.

## Components

### Buttons
Firm, plain, Bootstrap-shaped; weight 600 everywhere.
- **Shape:** gently rounded (0.5rem); large search button follows the 0.625rem field.
- **Primary:** Search-Band Navy fill, white text; hover and active go to Institutional Navy. Disabled is a desaturated navy (#6f86a3).
- **Search:** Commencement Gold fill with navy-900 text at weight 700, 1.5rem side padding (1rem on phones); hover Pressed Gold.
- **Outline primary:** Link Navy text on a strong-hairline border; hover fills Search-Band Navy with white text.
- **Outline secondary:** Muted Ink text on a hairline border; hover fills Deeper Ground. Used for Filters toggles, password reveal, secondary admin actions.
- **Busy:** `aria-busy="true"` dims to 75% and blocks pointer events.
- **Focus:** border shifts to Focus Blue with the 0.25rem focus ring.

### Chips
- **Filter chip:** white pill with hairline border, a muted bold label ("Department") then the value, then a small close icon; the whole chip is the remove link. Hover: strong-hairline border, Deeper Ground fill. A "Clear all" link appears beside two or more chips.
- **Tag:** Tag Wash pill, navy-800 text at 600. On profiles tags are links (larger, 0.9375rem) that hover to white with a strong-hairline border and search for others sharing that tag.
- **Choice pill (admin):** white pill toggles inside a scrollable tinted box; selected state fills Search-Band Navy with a drawn check mark.

### Cards / Containers
- **Corner Style:** 0.75rem.
- **Background:** Paper White on Blue-Grey Ground.
- **Shadow Strategy:** flat at rest; see Card lift.
- **Border:** 1px Hairline; Strong Hairline on hover.
- **Internal Padding:** 1.5rem (1.1rem on phone cards); filter panel 1.25rem.

### Faculty Card (signature)
Centered stack: 4.75rem avatar, name (card title, whole card is the link), designation in Link Navy at 600, department and university on two muted lines, then up to two expertise tags pinned to the card bottom so rows align. Hover lifts 2px over 0.2s on `cubic-bezier(.16, 1, .3, 1)` and underlines the name. On phones it becomes a horizontal row.

### Inputs / Fields
- **Style:** white fill, 1px hairline, 0.5rem radius, every field with a visible label above it.
- **Focus:** Focus Blue border plus 0.25rem 35% ring.
- **Search field:** large input group with a leading search icon, white border, 0.625rem radius and the search-float shadow; on focus the whole group takes a 3px gold outline offset 2px.
- **Error:** Bootstrap invalid state with inline message; required marks in danger red (#b02a37).

### Navigation
Institutional Navy bar, 0.75rem vertical padding. Brand (mortarboard mark in a white rounded square, "Faculty Directory" at 700, 1.2rem) on the left; links on the right at 600 in 82% white, hover to white on an 8% white wash, active on a 14% white wash with `aria-current`. Collapses behind a toggler under 768px.

### Profile Header
Search-Band Navy band with a back link in Band Text that names where it returns ("Back to results" or "Back to directory"), an 8rem white initials disc or photo, the name as headline, designation in gold, and "Department · University" in Band Text.

### Empty State
White card with a dashed strong-hairline border, a large muted person icon, "No results found", one short sentence, and two ways out: remove the last filter (outline) or show all (primary).

## Do's and Don'ts

### Do:
- **Do** frame every page in navy (navy-900 bar and footer, navy-800 title band) and put content on white 0.75rem cards over the ground (#e8eef5).
- **Do** give every filter and form control a visible label at 0.875rem / 600 in muted ink.
- **Do** show the result count in tabular numerals with removable chips for every active filter.
- **Do** use an initials disc (Deeper Ground fill, navy-800 text) whenever a person has no photo.
- **Do** keep the 3px Focus Blue outline (gold on the navy search band) visible on every interactive element.
- **Do** honor reduced motion: transitions collapse and the card lift is removed.
- **Do** keep the footer notice that faculty listings are sample entries, not official university records.

### Don't:
- **Don't** use gold on white or the blue-grey ground, or for anything other than the search action, its focus outline and the profile designation.
- **Don't** add shadows to cards at rest; depth at rest comes from white on ground.
- **Don't** introduce a second typeface; build hierarchy from Source Sans 3 weights and navy.
- **Don't** use circles for anything except people, or pills for anything except tags, chips and choices.
- **Don't** ship an empty result without a way back (remove a filter or show all).
