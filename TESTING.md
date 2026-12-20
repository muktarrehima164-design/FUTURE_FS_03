# Testing & Debugging Guide

## Automated checks already run

### Frontend production build

```powershell
cd client
npm.cmd run build
```

Expected: `✓ built successfully`.

### Backend validator tests

```powershell
cd server
npm.cmd test
```

Expected: all validator tests pass.

### Backend syntax check

```powershell
Get-ChildItem -Recurse -File server -Filter *.js | ForEach-Object { node --check $_.FullName }
```

## Manual test checklist

### Public website

1. Start backend:
   ```powershell
   cd server
   cp .env.example .env
   npm.cmd run dev
   ```
2. Start frontend:
   ```powershell
   cd client
   cp .env.example .env
   npm.cmd run dev
   ```
3. Open `http://localhost:5173`.
4. Test:
   - Desktop/tablet/mobile layouts.
   - Navbar mobile toggle.
   - Home CTAs.
   - About page content.
   - Menu category filters.
   - Contact form validation and successful submission.
   - Reservation form validation and successful submission.
   - Call/WhatsApp/map links.
   - Testimonials label: must say sample/demo only.

### API with Postman or browser

- `GET http://localhost:5000/api/health`
- `GET http://localhost:5000/api/menu-items`
- `POST http://localhost:5000/api/inquiries` with invalid data → 400.
- `POST http://localhost:5000/api/inquiries` with valid data → 201 (requires PostgreSQL).
- `GET http://localhost:5000/api/admin/stats` without token → 401.
- `POST /api/admin/login` with wrong password → 401 (requires admin account).
- Login with correct credentials → token.
- Use token to call `/api/admin/stats`, `/api/admin/menu-items`, etc.

### Admin dashboard

1. Go to `http://localhost:5173/admin/login`.
2. Login with a created admin account.
3. Confirm dashboard stats load.
4. Update inquiry/reservation statuses.
5. Add a menu item.
6. Edit the same item.
7. Delete the item.
8. Add/edit/delete a category.
9. Logout.
10. Confirm `/admin/dashboard` redirects to login after logout.

## Common errors

### `db: unavailable` in health response
PostgreSQL is not reachable. Check `.env` values and confirm the database exists.

### Forms show “Failed to fetch”
Backend is not running, `VITE_API_URL` is wrong, or CORS `CLIENT_URL` does not include the frontend URL.

### Admin login returns 401
Admin account does not exist, password is wrong, or `ADMIN_EMAIL` differs from the seeded email.

### Protected route says authentication required
No token was sent. Log in again; token may be missing or expired.

### Unique constraint error
Category name or admin email already exists.
