# Teqwa Website — Professional Local Business Website & Live Client Pitch

A full-stack, responsive demo website for **Teqwa**, a local cafe near Kemissie Secondary School in Kemissie, Ethiopia.

> **Demo policy:** Only verified information is presented as fact: business name **Teqwa**, location **Near Kemissie Secondary School, Kemissie, Ethiopia**, and phone **+251 70 715 7322**. Menu items, prices, photos, hours, map pin, social links, About text, and testimonials are clearly labeled demo placeholders until confirmed by the owner.

## Project status

- [x] Stage 1: Business research & requirements analysis
- [x] Stage 2: Project planning & feature selection
- [x] Stage 3: UI/UX design & color selection
- [x] Stage 4: Project setup & folder structure
- [x] Stage 5: Frontend development
- [x] Stage 6: Backend API development
- [x] Stage 7: PostgreSQL database integration
- [x] Stage 8: Frontend & backend integration
- [x] Stage 9: Testing & debugging
- [x] Stage 10: Security improvements
- [x] Stage 11: GitHub repository preparation
- [ ] Stage 12: Live deployment — configuration prepared; publishing requires your hosting/DB accounts
- [x] Stage 13: Final client pitch

Supporting documents:
- `API.md` — API endpoints and request examples
- `TESTING.md` — manual and automated testing guide
- `DEPLOYMENT.md` — free/low-cost deployment guide
- `PITCH.md` — professional client presentation script
- `database/schema.sql` — PostgreSQL schema
- `database/seed.sql` — demo content

## Tech stack

### Frontend
- React.js with Vite
- JavaScript ES6+
- HTML5, CSS3
- Bootstrap 5
- React Icons
- React Router

### Backend
- Node.js
- Express.js
- RESTful APIs
- JWT authentication
- bcrypt password hashing
- Helmet security headers
- express-rate-limit

### Database
- PostgreSQL
- Parameterized SQL queries
- Proper primary keys, foreign keys, checks, constraints, and indexes

## Folder structure

```text
.
├── client/                 # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   ├── common/
│   │   │   ├── contact/
│   │   │   ├── home/
│   │   │   ├── menu/
│   │   │   └── reservation/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   │   └── admin/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── server/                 # Node.js + Express backend
│   ├── scripts/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── validators/
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── reset.sql
├── API.md
├── DEPLOYMENT.md
├── PITCH.md
├── TESTING.md
└── README.md
```

## Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm
- PostgreSQL 14+
- Git
- VS Code
- Postman, Thunder Client, or browser devtools for API testing

On Windows PowerShell, `npm` may be blocked by script execution policy. Use `npm.cmd` as shown below.

## 1. Clone or open the project

```powershell
cd "C:\Users\Rehima\Documents\Default Project"
git init -b main
```

If you already cloned from GitHub, skip `git init`.

## 2. Install dependencies

```powershell
cd client
npm.cmd install
cd ..
cd server
npm.cmd install
cd ..
```

## 3. Configure environment variables

### Frontend

```powershell
cd client
Copy-Item .env.example .env
cd ..
```

`client/.env`:

```text
VITE_API_URL=http://localhost:5000/api
```

### Backend

```powershell
cd server
Copy-Item .env.example .env
cd ..
```

`server/.env` example for local PostgreSQL:

```text
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=teqwa_db
DB_USER=postgres
DB_PASSWORD=your-local-password
DB_SSL=false

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
```

Never commit `.env` files.

## 4. Create and seed the PostgreSQL database

```powershell
psql -U postgres -c "CREATE DATABASE teqwa_db;"
psql -U postgres -d teqwa_db -f database/schema.sql
psql -U postgres -d teqwa_db -f database/seed.sql
```

If PostgreSQL is installed with a password prompt, use:

```powershell
$env:PGPASSWORD="your-local-password"
psql -U postgres -h localhost -c "CREATE DATABASE teqwa_db;"
psql -U postgres -h localhost -d teqwa_db -f database/schema.sql
psql -U postgres -h localhost -d teqwa_db -f database/seed.sql
```

## 5. Create an admin account

```powershell
cd server
$env:ADMIN_NAME="Teqwa Admin"
$env:ADMIN_EMAIL="admin@teqwa.local"
$env:ADMIN_PASSWORD="choose-a-strong-password"
npm.cmd run create-admin
cd ..
```

The script hashes the password with bcrypt before storing it.

## 6. Run the project

### Backend

```powershell
cd server
npm.cmd run dev
```

Health check: `http://localhost:5000/api/health`

### Frontend

In a second terminal:

```powershell
cd client
npm.cmd run dev
```

Website: `http://localhost:5173`

Admin login: `http://localhost:5173/admin/login`

## Main features

### Public website
- Responsive Home page with strong calls to action.
- About page with mission/vision/values placeholders.
- Menu page with categories, ETB prices, images, availability, and API-driven data.
- Contact page with inquiry form, phone, WhatsApp, map/directions, and hours.
- Reservation request form.
- Client-side validation plus server-side validation.
- Clear success and error messages.
- SEO-friendly titles, semantic structure, and image alt text.
- Demo-safe labels for unverified content.

### Admin dashboard
- JWT-protected login.
- Dashboard statistics.
- Inquiry list and status updates.
- Reservation list and status updates.
- Menu item create, edit, delete, price, description, image, and availability management.
- Category create, edit, and delete.
- Logout.

## Security implementation

- Server-side validation on all public and admin write routes.
- bcrypt password hashing.
- JWT-protected admin routes.
- Environment variables for secrets.
- Parameterized PostgreSQL queries.
- Helmet security headers.
- Rate limiting for global requests, forms, and login.
- Restricted CORS origins.
- Body size limit.
- Centralized error handling.
- No passwords, JWT secrets, or database credentials in frontend code or Git.

## Testing

Automated validator tests:

```powershell
cd server
npm.cmd test
cd ..
```

Production frontend build:

```powershell
cd client
npm.cmd run build
cd ..
```

See `TESTING.md` for the full manual checklist.

## Deployment

See `DEPLOYMENT.md`.

Recommended free/low-cost stack:
- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL

Live deployment URL will be added after publishing with your accounts:

```text
https://YOUR-FRONTEND-URL
```

## Business pitch

See `PITCH.md`.

## Demo content warning

Before presenting to the real owner or going public live:

- Get owner permission for name, phone, location, and any photos.
- Replace demo prices/menu items with verified menu details.
- Replace demo hours with real hours.
- Add the exact Google Maps pin.
- Confirm WhatsApp availability.
- Replace demo testimonials with real approved reviews or remove them.
- Add real social media links.
- Replace About/Mission/Vision placeholders with owner-approved text.
