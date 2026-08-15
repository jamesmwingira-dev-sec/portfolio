# Portfolio — React + Spring Boot

A personal portfolio site with Home / About / Skills / Projects / Contact
sections, plus a lightweight admin area to add/delete projects and view
contact messages.

## Stack
- **Backend:** Spring Boot 3 (Web, Data JPA, Validation), MySQL
- **Frontend:** React 18, Material UI, React Router

## Project layout
```
portfolio/
├── pom.xml                        # Backend Maven project (open this in IntelliJ)
├── src/main/java/com/james/portfolio/
│   ├── model/          # Project, ContactMessage (JPA entities)
│   ├── repository/     # Spring Data repositories
│   ├── controller/     # ProjectController, ContactController, AdminController
│   ├── dto/            # Validated request DTOs
│   ├── config/         # CORS + simple admin-key auth
│   └── exception/      # Global exception handling
├── src/main/resources/
│   ├── application.properties
│   └── static/         # production React build gets copied here
└── frontend/           # React app (separate npm project)
    └── src/
        ├── components/ # Home, About, Skills, Projects, Contact, Navbar, Footer
        └── admin/       # AdminLogin, AdminDashboard, AddProject, ProjectList, Messages
```

## Running it

### 1. MySQL
Create nothing manually — `createDatabaseIfNotExist=true` in
`application.properties` will create `portfolio_db` on first run. Just make
sure MySQL is running locally and update the username/password in
`src/main/resources/application.properties` to match your setup.

### 2. Backend (IntelliJ)
Open the `portfolio` folder in IntelliJ Community Edition as a Maven
project (it will pick up `pom.xml` automatically). Run
`PortfolioApplication.java`. It starts on `http://localhost:8080` and
seeds two sample projects on first run.

### 3. Frontend
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000` and proxies `/api/**` to the backend
(see `"proxy"` in `frontend/package.json`).

### 4. Admin access
Go to `/admin` and log in with the key set in
`portfolio.admin.key` (`application.properties`), default `admin123`.
**Change this before pushing anywhere public.** It's a single shared
key sent as the `X-Admin-Key` header — simple by design for a
portfolio project; swap in Spring Security + JWT if you ever need
real multi-user auth.

## Shipping the frontend with the backend (optional, one deployable jar)
```bash
cd frontend
npm run build
cp -r build/* ../src/main/resources/static/
cd ..
mvn clean package
```
Then `http://localhost:8080` serves the whole app.

## Putting it on GitHub
```bash
git init
git add .
git commit -m "Initial portfolio: React + Spring Boot"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

## API summary
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/projects` | none | List projects |
| GET | `/api/projects/{id}` | none | Get one project |
| POST | `/api/contact` | none | Submit a contact message (validated) |
| POST | `/api/admin/login` | none | Check an admin key |
| POST | `/api/admin/projects` | `X-Admin-Key` | Add a project (validated) |
| DELETE | `/api/admin/projects/{id}` | `X-Admin-Key` | Delete a project |
| GET | `/api/admin/messages` | `X-Admin-Key` | View contact messages |
| PUT | `/api/admin/messages/{id}/read` | `X-Admin-Key` | Mark a message read |
| DELETE | `/api/admin/messages/{id}` | `X-Admin-Key` | Delete a message |

## Notes / next steps
- Placeholder content (bio, GitHub/LinkedIn links, seeded sample
  projects) is marked in `About.js`, `Footer.js`, and `DataSeeder.java`
  — swap in your own.
- Image uploads aren't wired up; `imageUrl` on a project just expects
  a link (e.g. hosted on GitHub or elsewhere).
