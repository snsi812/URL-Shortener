# Snip — URL Shortener

A full-stack MERN URL shortener: create short links, track clicks, manage them from a dashboard.

## Stack
- **Frontend:** React (Vite) + React Router + Tailwind CSS + Axios
- **Backend:** Node.js + Express + MongoDB (Mongoose) + JWT auth
- **Extras:** rate limiting, custom aliases, click history, unique-index-enforced short codes

## Features
- Register / login (JWT, bcrypt-hashed passwords)
- Create short URLs, with optional custom alias
- Redirect route with live click counting
- Dashboard: total URLs, total clicks, latest URL, full table with copy/delete
- Profile page
- Rate limiting on auth, URL creation, and redirects

## Project structure
```
url-shortener/
├── server/          Express API
│   ├── config/      DB connection
│   ├── controllers/ Route logic
│   ├── middleware/  Auth, error handling, rate limiting
│   ├── models/      Mongoose schemas (User, Url)
│   ├── routes/      Express routers
│   └── server.js    Entry point
└── client/          React app (Vite)
    └── src/
        ├── components/  Navbar, UrlTable, ProtectedRoute
        ├── context/     AuthContext (JWT session state)
        ├── pages/       Home, Login, Register, Dashboard, CreateUrl, Profile
        └── services/    Axios instance with interceptors
```

## Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
```
Edit `.env`:
- `MONGO_URI` — your MongoDB connection string (local Mongo or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas), free tier works fine)
- `JWT_SECRET` — any long random string (e.g. `openssl rand -hex 32`)
- `CLIENT_URL` — where your React app runs (default `http://localhost:5173`)
- `BASE_URL` — where this API runs (default `http://localhost:5000`) — used to build the short links returned to the frontend

```bash
npm run dev
```
Server starts on `http://localhost:5000`.

### 2. Frontend
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
App runs on `http://localhost:5173`.

### 3. Try it
1. Go to `http://localhost:5173`, sign up.
2. Create a short URL (with or without a custom alias).
3. Visit the generated short link — it redirects you and increments the click count.
4. Check the dashboard — click count updates without a refresh.

## Notes on design decisions
- **Unique index on `shortCode`** (not just an app-level check) — prevents a race condition where two requests generate the same random code at the same instant.
- **Rate limiting** on `/api/auth/*`, `/api/urls` (create), and the redirect route — mitigates brute-force login attempts, mass link creation, and click-fraud scripts.
- **Password hash never leaves the server** — `User.toJSON()` strips it before any response is serialized, so even a coding mistake elsewhere can't leak it.
- **Custom aliases** are validated against a strict pattern (`3-20` chars, alphanumeric + `-`/`_`) to avoid collisions with routes or weird characters in URLs.
- **Click history** is stored per-click (timestamp + referrer) as a stretch feature — the current dashboard just uses the count, but the data's there if you want to add a "clicks over time" chart later.

## Deployment (matches your original plan)
- Frontend → Vercel (set `VITE_API_URL` to your deployed backend's `/api` URL)
- Backend → Render (set all `.env` vars in the dashboard; set `BASE_URL` to your Render URL)
- Database → MongoDB Atlas

## Possible next steps
- Add a "clicks over time" chart using the `clickHistory` array already being collected
- Add URL expiration (the `expiresAt` field on the model is already there, just needs a UI + cron cleanup)
- Add dark mode toggle (Tailwind `darkMode: "class"` is already configured)
