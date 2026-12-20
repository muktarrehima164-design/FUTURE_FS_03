# Free/Low-Cost Deployment Guide

This project is deployment-ready. A live deployment cannot be completed from the code alone because it requires accounts, a database connection string, and a generated JWT secret. Use the steps below to publish it without paying where free tiers are currently available.

Provider free tiers change over time. Check each provider’s current pricing before deploying.

## Recommended setup

| Layer | Provider option | Notes |
|---|---|---|
| Frontend | Vercel | Best for Vite/React; fast global CDN |
| Backend | Render Web Service | Runs Node/Express continuously |
| Database | Neon PostgreSQL | Managed PostgreSQL with a free tier for small projects |

---

## 1. Deploy PostgreSQL (Neon)

1. Create a Neon account and a new project.
2. Create a database named `teqwa_db` or copy the provided database name.
3. Open the SQL editor.
4. Run `database/schema.sql`.
5. Run `database/seed.sql`.
6. Copy the PostgreSQL connection details:
   - host
   - port
   - database
   - user
   - password
7. Set `DB_SSL=true` for the backend because most hosted PostgreSQL providers require SSL.

---

## 2. Create the admin account

Run locally from the `server` folder using the production database credentials:

```powershell
$env:DB_HOST="your-db-host"
$env:DB_PORT="5432"
$env:DB_NAME="teqwa_db"
$env:DB_USER="your-db-user"
$env:DB_PASSWORD="your-db-password"
$env:DB_SSL="true"
$env:ADMIN_NAME="Teqwa Admin"
$env:ADMIN_EMAIL="admin@teqwa.local"
$env:ADMIN_PASSWORD="choose-a-strong-password"
npm.cmd run create-admin
```

Do not commit the password. The script stores only a bcrypt hash.

---

## 3. Deploy the backend (Render)

1. Create a Render Web Service from this GitHub repository.
2. Set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add environment variables:

```text
NODE_ENV=production
PORT=10000
CLIENT_URL=https://your-frontend.vercel.app
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=teqwa_db
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_SSL=true
JWT_SECRET=long-random-secret
JWT_EXPIRES_IN=1d
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
AUTH_LIMIT_MAX=10
```

4. Deploy.
5. Test: `https://your-api.onrender.com/api/health`

Generate `JWT_SECRET` locally with:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

---

## 4. Deploy the frontend (Vercel)

1. Import the GitHub repository into Vercel.
2. Set:
   - **Root Directory:** `client`
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add environment variable:

```text
VITE_API_URL=https://your-api.onrender.com/api
```

4. Deploy.
5. Test:
   - Home page
   - Menu page (data from PostgreSQL)
   - Contact form (creates inquiry in PostgreSQL)
   - Reservation form (creates reservation in PostgreSQL)
   - Admin login and dashboard

`client/vercel.json` is included so React Router routes work on refresh.

---

## 5. Update CORS after deployment

The backend `CLIENT_URL` must include the actual frontend URL.

If you have multiple frontend URLs, separate them with commas:

```text
CLIENT_URL=https://teqwa.vercel.app,http://localhost:5173
```

---

## 6. Go-live checklist

- [ ] Owner permission confirmed for name, phone, location, photos, menu, and hours.
- [ ] Demo menu items replaced with verified items/prices.
- [ ] Demo testimonials replaced with real approved testimonials or removed.
- [ ] Exact Google Maps pin added.
- [ ] WhatsApp number confirmed.
- [ ] Social links replaced with real links.
- [ ] Admin password changed and stored only in the deployment environment.
- [ ] `JWT_SECRET` generated and stored only in the deployment environment.
- [ ] Health endpoint returns `database: connected`.
- [ ] Contact and reservation forms save records.
- [ ] Admin dashboard can manage data.
- [ ] Mobile responsiveness checked on a real phone.

## Live URL placeholder

Add the final URL here after deployment:

```text
https://YOUR-FRONTEND-URL
```
