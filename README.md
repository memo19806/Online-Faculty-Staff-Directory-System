# Online Faculty / Staff Directory System

A web app where anyone can browse and search faculty members across several universities, and admins manage the records.
It is built with the **MVC pattern** (Node.js + Express controllers, EJS + **Bootstrap 5** views, SQLite models) and works on **mobile and desktop**.

Planning documents are in the repository root: ERD, class diagram, activity diagrams, and user stories.
The class diagram as implemented is in **[docs/class-diagram.md](docs/class-diagram.md)**.
The full design and implementation document (companion to the SRS) is **[docs/Implementation_Online_Faculty_Staff_Directory.pdf](docs/Implementation_Online_Faculty_Staff_Directory.pdf)**.

> **Demo data:** the six universities are real Egyptian universities: ECU, AUC, Badr University in Cairo, Cairo University, Ain Shams University and AAST.
> Dr. Reem Aliraqi (Teaching Assistant, Software Engineering, ECU) is listed by the project team. Every other faculty member is a sample entry, and all emails use `example.edu` addresses.
> Search for **Reem Aliraqi** to try it.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm start          # http://localhost:3000
npm test           # runs all module tests
```

The first start creates `data/directory.db` and fills it with sample data.

**Admin sign-in:** `http://localhost:3000/admin/login`, username `admin`, password `Admin@123`.
Set `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `SESSION_SECRET` before the first start to change them. Delete `data/` to reset the database.

## Modules

There are six modules, each with its own test suite under `tests/`. All 63 tests pass.

| # | Module | User stories | What it does | Tests |
|---|---|---|---|---|
| 1 | **Admin Authentication** | US-1, US-2 | Sign in with a bcrypt-hashed password, sign out, session protection for admin pages, CSRF tokens on forms | `tests/1-authentication.test.js` |
| 2 | **Faculty Management** | US-3 to US-7 | Add, list, view, update and delete faculty (delete asks for confirmation first), photo upload, linked courses, expertise and interests | `tests/2-faculty-management.test.js` |
| 3 | **Faculty Validation** | US-8 | Checks required fields, email format and phone format, and rejects duplicate emails or the same name twice in one department. All errors are reported together, on the server and in the browser | `tests/3-validation.test.js` |
| 4 | **Directory Browsing** | US-9, US-10 | Public directory with no login, page by page, plus a full public profile for each person | `tests/4-directory-browsing.test.js` |
| 5 | **Search and Filtering** | US-11 to US-18 | Search by name, and filter by university, department, course, expertise and interest. Every filter can be combined with the others and removed as a chip. Shows a clear "No results found" message when nothing matches | `tests/5-search-filter.test.js` |
| 6 | **Reference Data** | supports US-3 | Admins maintain the lists of universities, departments, courses, expertise areas and interests | `tests/6-reference-data.test.js` |

## Pages (Bootstrap front end)

| Page | URL | Who |
|---|---|---|
| Directory with search and filters | `/directory` | Everyone |
| Faculty profile | `/directory/:id` | Everyone |
| Admin sign-in | `/admin/login` | Admin |
| Faculty records (list) | `/admin/faculty` | Admin |
| Add / edit faculty member | `/admin/faculty/new`, `/admin/faculty/:id/edit` | Admin |
| Faculty record details | `/admin/faculty/:id` | Admin |
| Delete confirmation | modal, or `/admin/faculty/:id/delete` without JavaScript | Admin |
| Reference data | `/admin/reference/:type` | Admin |

### Responsive design

- Phones get a collapsing navbar, filters behind a **Filters** button, 1-column result cards with the avatar beside the text, and admin tables that hide secondary columns.
- Tablets show 2 columns. Desktops show 3 to 4 columns, and the form gets a sticky photo and save panel.
- Labeled controls, visible focus rings, a skip link and keyboard-reachable actions are included. Motion is turned down when the system asks for reduced motion.

## Project structure (MVC)

```
server.js                     entry point
src/
  app.js                      Express wiring (middleware, static files, errors)
  config/database.js          SQLite connection + schema (from the ERD)
  models/                     MODEL: University, Department, Faculty, Lookup, Course,
                              ExpertiseArea, ProfessionalInterest, Admin, User,
                              SearchDetails, FacultyManager
  validators/FacultyValidator.js
  controllers/                CONTROLLER: Directory, Auth, Admin, ReferenceData
  views/                      VIEW: EJS + Bootstrap (directory/, admin/, partials/, errors/)
  routes/index.js             URL → controller action
  middleware/                 auth guard, CSRF, photo upload
  seed/seed.js                demo data (Egyptian universities)
public/                       CSS, JS (progressive enhancement), uploads
tests/                        Jest + Supertest, one suite per module
docs/class-diagram.md         implementation class diagram (Mermaid)
```
