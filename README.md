# Portfolio project (website + admin dashboard + API)

To put this online (Vercel + Render + MongoDB Atlas), follow **DEPLOY.md**.

This folder contains three apps that work together:

| Folder       | What it is                                         | Address                  |
|--------------|----------------------------------------------------|--------------------------|
| `portfolio/` | Your public website (Home, About, Projects, Education, Contact Us) | http://localhost:3000 |
| `admin/`     | Dashboard to change everything on the website      | http://localhost:3001    |
| `backend/`   | API + MongoDB database (models, controllers, routes, server.js) | http://localhost:5000 |

You do not need to edit code to change your content. Use the admin dashboard.

---

## 1. Requirements
- Node.js 18 or newer
- MongoDB: either a local server (`mongodb://127.0.0.1:27017`) or a free MongoDB Atlas cluster

## 2. Set up the backend
```bash
cd backend
npm install
```
Open `backend/.env` and check these values:
- `MONGODB_URI` – your MongoDB address
- `JWT_SECRET` – change to a long random text
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` – the login for the dashboard

Create the admin account and starter content (run once):
```bash
npm run seed
```

Start the API:
```bash
npm run dev
```
You should see `MongoDB connected` and `API running at http://localhost:5000`.

## 3. Set up the admin dashboard
```bash
cd admin
npm install
npm run dev        # http://localhost:3001
```
Log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `backend/.env`.

## 4. Set up the portfolio website
```bash
cd portfolio
npm install
npm run dev        # http://localhost:3000
```

Run all three at the same time (three terminals). Then open the dashboard, change your name, upload your photo, and add projects. Refresh the website to see the changes.

---

## What you can change from the dashboard
| Section | What you change |
|---------|-----------------|
| Profile & photo | Name, roles that rotate after "I'm a", tagline, intro, availability, profile picture, stats, email, phone, location, resume link, GitHub, LinkedIn |
| About page | About paragraphs, skills, highlights |
| Projects | Add, edit, delete projects, with title, year, description, technologies, image, live link, source link, display order |
| Education | Add, edit, delete education entries |
| Certifications | Add, edit, delete certifications |

## Where things are stored
- **Text and settings:** MongoDB (collections: `profiles`, `projects`, `educations`, `certifications`, `admins`)
- **Images:** `backend/uploads/` (served at `http://localhost:5000/uploads/...`)

## Backend structure
```
backend/
  server.js               starts the server, connects routes and middleware
  seed.js                 creates the admin account and starter content
  .env                    your settings (keep private, never share or upload)
  config/db.js            MongoDB connection
  models/                 database shapes: Admin, Profile, Project, Education, Certification
  controllers/            the logic for each feature
  routes/                 the web addresses (endpoints) for each feature
  middleware/             login check (auth), image upload (upload), error messages (errorHandler)
  uploads/                uploaded images
```

## API endpoints
| Method | Address | Who can use it | Purpose |
|--------|---------|----------------|---------|
| GET | `/api/content` | Public | Everything the website needs in one request |
| POST | `/api/auth/login` | Public | Admin login (returns a token) |
| GET | `/api/auth/me` | Admin | Checks a saved login |
| GET / PUT | `/api/profile` | Public / Admin | Read or update profile, about and photo |
| GET / POST | `/api/projects` | Public / Admin | List or add projects |
| PUT / DELETE | `/api/projects/:id` | Admin | Edit or delete a project |
| GET / POST | `/api/education` | Public / Admin | List or add education |
| PUT / DELETE | `/api/education/:id` | Admin | Edit or delete education |
| GET / POST | `/api/certifications` | Public / Admin | List or add certifications |
| PUT / DELETE | `/api/certifications/:id` | Admin | Edit or delete certifications |
| POST | `/api/upload` | Admin | Upload an image (form field `file`) |

## Going live later
- Set `CLIENT_URLS` in `backend/.env` to your real website and dashboard addresses.
- Set `NEXT_PUBLIC_API_URL` in `portfolio/.env.local` and `admin/.env.local` to your deployed API address.
- Use a strong `JWT_SECRET` and `ADMIN_PASSWORD`.
