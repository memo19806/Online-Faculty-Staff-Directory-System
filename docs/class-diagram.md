# Implementation class diagram (MVC)

This is the class diagram from `Class diagram.pdf`, as it is implemented in code and split into the three MVC layers.
GitHub renders the Mermaid diagram below.

- **Model** (`src/models`, `src/validators`): entities, the data-access service, and validation
- **View** (`src/views`): EJS templates styled with Bootstrap 5
- **Controller** (`src/controllers`): handle requests, call models, and render views

```mermaid
classDiagram
  direction LR

  namespace Model {
    class University {
      +int universityId
      +string name
      +findAll()$ University[]
      +findById(id)$ University
      +create(name)$ University
      +delete(id)$ bool
    }
    class Department {
      +int departmentId
      +int universityId
      +string name
      +findAll()$ Department[]
      +groupedByUniversity()$ object[]
      +create(universityId, name)$ Department
      +delete(id)$ bool
    }
    class Faculty {
      +int facultyId
      +string name
      +string designation
      +string email
      +string phoneNumber
      +string photo
      +int departmentId
      +Course[] courses
      +ExpertiseArea[] expertise
      +ProfessionalInterest[] interests
      +initials() string
    }
    class Lookup {
      <<abstract>>
      +int id
      +string name
      +findAll()$
      +findById(id)$
      +create(name)$
      +delete(id)$
    }
    class Course {
      +courseId() int
      +courseName() string
    }
    class ExpertiseArea
    class ProfessionalInterest
    class Admin {
      +int adminId
      +string username
      -string passwordHash
      +authenticate(username, password)$ Admin
      +verifyPassword(password) bool
      +create(username, password)$ Admin
    }
    class User {
      +viewDirectory(page) Result
      +viewFacultyProfile(id) Faculty
      +searchFaculty(details, page) Result
    }
    class SearchDetails {
      +string name
      +int university
      +int department
      +int course
      +int expertise
      +int interest
      +fromQuery(query)$ SearchDetails
      +isEmpty() bool
      +toQueryString(overrides) string
    }
    class FacultyManager {
      +add(data)$ Faculty
      +update(id, data)$ Faculty
      +delete(id)$ bool
      +getAll()$ Faculty[]
      +getById(id)$ Faculty
      +search(details, page)$ Result
    }
    class FacultyValidator {
      +validate(input, options) ValidationResult
    }
  }

  namespace Controller {
    class DirectoryController {
      +index(req, res)
      +profile(req, res)
    }
    class AuthController {
      +showLogin(req, res)
      +login(req, res)
      +logout(req, res)
    }
    class AdminController {
      +list(req, res)
      +show(req, res)
      +newForm(req, res)
      +create(req, res)
      +editForm(req, res)
      +update(req, res)
      +confirmDelete(req, res)
      +destroy(req, res)
    }
    class ReferenceDataController {
      +index(req, res)
      +create(req, res)
      +destroy(req, res)
    }
  }

  namespace View {
    class DirectoryViews {
      <<EJS + Bootstrap>>
      directory/index.ejs
      directory/profile.ejs
    }
    class AdminViews {
      <<EJS + Bootstrap>>
      admin/login.ejs
      admin/list.ejs
      admin/show.ejs
      admin/form.ejs
      admin/delete.ejs
      admin/reference.ejs
    }
  }

  University "1" --> "0..*" Department : has
  Department "1" --> "0..*" Faculty : employs
  Faculty "0..*" -- "0..*" Course : teaches
  Faculty "0..*" -- "0..*" ExpertiseArea : expert in
  Faculty "0..*" -- "0..*" ProfessionalInterest : interested in
  Lookup <|-- Course
  Lookup <|-- ExpertiseArea
  Lookup <|-- ProfessionalInterest
  FacultyManager ..> Faculty : creates
  FacultyManager ..> SearchDetails : uses
  User ..> FacultyManager : uses
  FacultyValidator ..> FacultyManager : duplicate check

  DirectoryController ..> User
  DirectoryController ..> SearchDetails
  DirectoryController ..> DirectoryViews : renders
  AuthController ..> Admin
  AuthController ..> AdminViews : renders
  AdminController ..> FacultyManager
  AdminController ..> FacultyValidator
  AdminController ..> AdminViews : renders
  ReferenceDataController ..> University
  ReferenceDataController ..> Department
  ReferenceDataController ..> Lookup
  ReferenceDataController ..> AdminViews : renders
```

## How the design maps to code

| Class diagram | Implementation | File |
|---|---|---|
| University | `University` model | `src/models/University.js` |
| Faculty | `Faculty` entity | `src/models/Faculty.js` |
| Course | `Course` (extends `Lookup`) | `src/models/Course.js` |
| Admin: login(), logout() | `Admin.authenticate()` + `AuthController.login/logout` | `src/models/Admin.js`, `src/controllers/AuthController.js` |
| Admin: addFaculty(), updateFaculty(), deleteFaculty(), viewFacultyList(), viewFacultyProfile() | `AdminController.create/update/destroy/list/show` | `src/controllers/AdminController.js` |
| User: viewDirectory(), viewFacultyProfile(), searchFaculty() | `User` model, used by `DirectoryController` | `src/models/User.js`, `src/controllers/DirectoryController.js` |
| Search Details | `SearchDetails` | `src/models/SearchDetails.js` |
| FacultyManager: add(), delete(), update(), getAll(), getById(), search() | `FacultyManager` | `src/models/FacultyManager.js` |
| ERD: department, expertise_area, professional_interest, link tables | `Department`, `ExpertiseArea`, `ProfessionalInterest`, schema | `src/models/*`, `src/config/database.js` |

## Request flow (search example, following the activity diagram)

```mermaid
sequenceDiagram
  actor V as Visitor
  participant R as Router
  participant C as DirectoryController
  participant U as User (Model)
  participant M as FacultyManager (Model)
  participant DB as SQLite
  participant Vw as directory/index.ejs (View)
  V->>R: GET /directory?q=...&expertise=...
  R->>C: index(req, res)
  C->>C: SearchDetails.fromQuery(req.query)
  C->>U: searchFaculty(details)
  U->>M: search(details)
  M->>DB: SELECT ... WHERE ... AND ...
  DB-->>M: rows
  M-->>C: { results, total }
  alt matching records found
    C->>Vw: render results grid
  else no match
    C->>Vw: render "No results found"
  end
  Vw-->>V: HTML (Bootstrap)
```
