# MERN Finance Manager

A full-stack finance management app built with React (Vite) and Node/Express/MongoDB. Track income, expenses, salaries, and generate exportable reports.

## Features
- JWT auth with access + refresh tokens
- Role-based access (user, admin)
- Transactions CRUD with filters, search, and sorting
- Category management with color coding
- Dashboard analytics with charts
- Reports with PDF and Excel export
- Light/dark mode and responsive UI
- Security: rate limiting, sanitization, secure headers

## Project Structure
```
mern-finance-manager/
  client/
  server/
```

## Setup

### 1) Backend
```
cd server
copy .env.example .env
npm install
npm run dev
```

### 2) Frontend
```
cd client
copy .env.example .env
npm install
npm run dev
```

### 3) Seed Data (optional)
```
cd server
npm run seed
```

Seed credentials:
- Admin: `admin@finance.local` / `Admin1234`
- User: `demo@finance.local` / `Demo1234`

## Notes
- Update `.env` values for production.
- Refresh token is stored in an httpOnly cookie.
- Admin panel is in Settings for admin users.

## Deploy (Recommended: Vercel + Render/Railway)

### Server on Render
1. Push this repo to GitHub.
2. Create a new **Web Service** in Render.
3. Select the repo and set **Root Directory** to `server`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add environment variables:
   - `MONGO_URI`
   - `JWT_ACCESS_SECRET`
   - `JWT_REFRESH_SECRET`
   - `CLIENT_URLS` (set to your Vercel client URL, e.g. `https://your-app.vercel.app`)
7. Deploy. Copy the Render service URL (e.g. `https://your-api.onrender.com`).

### Client on Vercel
1. Create a new Vercel project and import the repo.
2. Set **Root Directory** to `client`.
3. Add environment variable:
   - `VITE_API_URL` = your Render API URL + `/api`  
     Example: `https://your-api.onrender.com/api`
4. Deploy.

### Railway (Alternative)
1. Create a new Railway project and select the repo.
2. Set service root to `server`.
3. Add the same env vars as Render.
4. Deploy and use the Railway URL in `VITE_API_URL`.

## Scripts
- Server: `npm run dev`, `npm start`, `npm run seed`
- Client: `npm run dev`, `npm run build`, `npm run preview`
