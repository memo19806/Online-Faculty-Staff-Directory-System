---
version: 1
slug: "src-views"
primary_target: "src/views"
related_targets: []
---

# Faculty Directory: public directory + admin

Scope: every page of the web app (public directory, profile, admin login, admin faculty list/form/profile, reference data). Visitor mode: Operate (Read for profile pages).
Audience/job: visitors find a faculty member by name and combinable filters; admins keep records accurate.
Constraints: Bootstrap 5 HTML front end, MVC (Express/EJS), responsive mobile + desktop, fictional sample data labeled as such.
Quality bar (user-named): big-university people directories (Stanford Profiles, MIT, Harvard faculty finder).

## Direction contract
THESIS: The category standard, chosen on purpose: a university people directory as the best universities ship it. Refuses nothing in the arrangement; refuses sloppiness: misaligned cards, unlabeled filters, empty results with no way out.
OWN-WORLD: Institutional navy shell (#0b2545 bar, #13315c search band), white content cards on a pale blue-grey ground (#e8eef5), one family (Source Sans 3), round initials avatars where no photo exists, Bootstrap components throughout.
STORY: Visitor sees a large search box, filters for university, department, course, expertise, interest; results update with a visible count and removable filter chips; opens a profile. Admin signs in, manages records with validation and a confirmed delete.
FIRST VIEWPORT: Navy top bar (brand left, Directory / Admin right); navy search band with heading "Find a faculty member" and a wide search input with Search button; below, filter row and a 4-column card grid (headshot circle, name, designation, department · university). On mobile: filters collapse behind a "Filters" button, cards stack 1-up.
FORM: Canon (the standing exit), chosen by the user. seed:4dac3e74e5fea5f2
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
