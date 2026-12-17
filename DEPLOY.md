# Deploying the portfolio (Vercel + Render + MongoDB Atlas)

The same code runs locally and online. The only difference is the environment variables.

| Part | Where it runs | Folder to deploy | Address (example) |
|------|---------------|------------------|-------------------|
| Portfolio website | Vercel | `portfolio` | https://your-portfolio.vercel.app |
| Admin dashboard | Vercel | `admin` | https://your-admin.vercel.app |
| API + image storage | Render | `backend` | https://your-api.onrender.com |
| Database | MongoDB Atlas | – | cluster in Atlas |

Local development keeps working with `localhost` values in the `.env` / `.env.local` files. Those files are never uploaded to GitHub.

---

## 0. Before you start
1. **Change your MongoDB password.** Database passwords were shared in chat, so set a new one in Atlas (Database Access) and update `MONGODB_URI`.
2. Put the project on GitHub (one repository, containing the `backend`, `admin` and `portfolio` folders). The `.gitignore` files already exclude `.env` and `.env.local`. Check that no `.env` file appears on GitHub.

## 1. MongoDB Atlas
- **Network Access → Add IP Address → Allow access from anywhere (`0.0.0.0/0`).** Render's IP addresses change, so this is needed.
- Make sure the cluster is running (free clusters pause after inactivity; resume them if needed).

## 2. Backend on Render
1. Render → **New → Web Service** → connect your GitHub repository.
2. Settings:
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. **Environment** tab (add each variable; do not upload a `.env` file):

   | Key | Value |
   |-----|-------|
   | `MONGODB_URI` | your Atlas connection string (with the database name, e.g. `.../portfolio?...`) |
   | `JWT_SECRET` | a long random text (at least 32 characters) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `ADMIN_EMAIL` | your admin email |
   | `ADMIN_PASSWORD` | a strong password (used only by `npm run seed`) |
   | `CLIENT_URLS` | `http://localhost:3000,http://localhost:3001,https://your-portfolio.vercel.app,https://your-admin.vercel.app` |

   `PORT` is set by Render automatically. Do not add it.
4. Deploy. When it's live, open `https://your-api.onrender.com/api/health`. It should show `{"status":"ok"}`.
5. Create the admin account and starter content in the database. Run this on your computer (your `backend/.env` already points at the same Atlas database):
   ```bash
   cd backend
   npm run seed
   ```

## 3. Portfolio on Vercel
1. Vercel → **Add New → Project** → import the repository.
2. **Root Directory:** `portfolio`. Framework: Next.js (detected automatically).
3. **Environment Variables:**
   - `NEXT_PUBLIC_API_URL` = `https://your-api.onrender.com`
4. Deploy. Copy the address Vercel gives you, for example `https://your-portfolio.vercel.app`.

## 4. Admin dashboard on Vercel
1. Vercel → **Add New → Project** → import the same repository again.
2. **Root Directory:** `admin`.
3. **Environment Variables:**
   - `NEXT_PUBLIC_API_URL` = `https://your-api.onrender.com`
   - `NEXT_PUBLIC_PORTFOLIO_URL` = `https://your-portfolio.vercel.app`
4. Deploy.

## 5. Connect the three parts
- Go back to Render → Environment → set `CLIENT_URLS` to the **real** Vercel addresses (see the table in step 2). Save; Render redeploys.
- `NEXT_PUBLIC_*` values are built into the website when it is deployed. If you change one, redeploy that Vercel project (Deployments → Redeploy).

## 6. Keep the free Render service awake (recommended)
Free Render services sleep after about 15 minutes without traffic, so the first visit can be slow. Create a free monitor at UptimeRobot (or similar) that opens `https://your-api.onrender.com/api/health` every 5 minutes.

## 7. Check everything
- Open the portfolio address. Your content should appear.
- Open the admin address → log in → change your name → save → refresh the portfolio.
- Upload a photo, then check that it still shows after a few minutes. Images are stored in MongoDB, so they survive restarts.

## Troubleshooting
| Symptom | Likely cause |
|---------|--------------|
| Portfolio shows the default "Your Name" content | `NEXT_PUBLIC_API_URL` missing on Vercel, or the API is asleep/failing. Check the Render logs. |
| Admin says "Cannot reach the backend" | Wrong `NEXT_PUBLIC_API_URL`, or Render is still starting. Wait 30–60 seconds and retry. |
| Browser console says "is not allowed by CORS" / login fails | Add the exact Vercel address to `CLIENT_URLS` on Render (no trailing slash). |
| `MongoDB connection` error on Render | Atlas Network Access must allow `0.0.0.0/0`; check the password in `MONGODB_URI`. |
| Old photos are broken | Photos uploaded locally before this change were stored on disk. Upload them again in the admin. |
| Login says "Wrong email or password" on Render | Run `npm run seed` again with the correct `ADMIN_EMAIL` and `ADMIN_PASSWORD`. |
