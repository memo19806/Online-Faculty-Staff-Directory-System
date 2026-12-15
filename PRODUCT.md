# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Node.js 18 + Express (controllers) + EJS (views) + Bootstrap 5, SQLite database following the repository's ERD. Model classes mirror the repository's class diagram (University, Faculty, Course, Admin, User, SearchDetails, FacultyManager). Chosen by the user from a recommended option.

## Users

- **Visitors (User module):** students, researchers, and staff who want to find a faculty member: by name, or by narrowing across university, department, course taught, area of expertise, and professional interest. They browse without registering or logging in.
- **Administrators (Admin module):** university staff who log in to add, view, update, and delete faculty records and keep the directory accurate.

## Product Purpose

An online faculty/staff directory spanning several universities. Success: a visitor finds the right person in a few seconds with combinable filters, and an admin keeps records correct with validation (required fields, email format, duplicate detection) and a confirmation before deletion.

## Positioning

One public directory across multiple universities where every filter combines with every other (US-17), backed by an admin workflow that refuses invalid or duplicate records (US-8).

## Operating Context

Course project. Planning artifacts in the repository: ERD, class diagram, two activity diagrams (admin adds a faculty member; visitor searches the directory), and 18 user stories across four epics (Admin Authentication, Faculty Management, Faculty Directory Browsing, Faculty Search and Filtering). The implementation must show the MVC pattern, a Bootstrap HTML front end for every function, at least five working and tested modules, and responsive mobile + desktop layout.

## Capabilities and Constraints

- Admin: login, logout, add, list, view, update, delete (with confirmation), validation.
- User: browse, view public profile, search by name, filter by university / department / course / expertise / interest, combine criteria, clear "No results found" message.
- Terminology from the diagrams: University, Department, Faculty, Course, Expertise Area, Professional Interest, Admin.

## Evidence on Hand

Demo data for a course presentation. The universities are real Egyptian universities (ECU, AUC, Badr University in Cairo, Cairo University, Ain Shams University, AAST). Dr. Reem Aliraqi (Teaching Assistant, Software Engineering, ECU) is listed at the team's request; her courses and contact details are not known, so none were invented. All other faculty are invented sample entries with example.edu emails and no phone numbers, and the footer labels listings as sample entries rather than official records.

## Product Principles

1. Finding a person beats browsing a brochure: search and filters lead.
2. Every filter combines; the result count and active filters are always visible.
3. Admin actions are safe: validate before saving, confirm before deleting.
4. Works the same on a phone in a corridor as on a desktop in an office.

## Accessibility & Inclusion

WCAG 2.1 AA as the working standard: labeled form controls, keyboard-reachable actions, visible focus, sufficient contrast.
