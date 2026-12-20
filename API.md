# Teqwa API Reference

Base URL (local): `http://localhost:5000/api`

All responses use this shape:

```json
{
  "success": true,
  "message": "Message for the client",
  "data": {}
}
```

Validation errors:

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": {
    "fullName": "Full name is required."
  }
}
```

## Public endpoints

### GET `/api/health`
Checks API status and whether PostgreSQL is reachable.

### GET `/api/categories`
Returns all menu categories.

### GET `/api/categories/:id`
Returns one category.

### GET `/api/menu-items`
Returns menu items.

Optional query parameters:
- `categoryId=1`
- `available=true` or `available=false`
- `search=macchiato`

### GET `/api/menu-items/:id`
Returns one menu item.

### POST `/api/inquiries`
Creates a customer inquiry.

```json
{
  "fullName": "Abebe Bekele",
  "phone": "+251707157322",
  "message": "I would like to know your opening hours."
}
```

### POST `/api/reservations`
Creates a reservation request.

```json
{
  "fullName": "Abebe Bekele",
  "phone": "+251707157322",
  "date": "2026-12-25",
  "time": "18:30",
  "partySize": 4,
  "note": "Window seat if possible"
}
```

## Admin endpoints

Get a token first:

### POST `/api/admin/login`

```json
{
  "email": "admin@teqwa.local",
  "password": "your-password"
}
```

Successful response includes `data.token`.

Protected endpoints require:

```http
Authorization: Bearer <token>
```

### GET `/api/admin/me`
Verifies the current token.

### GET `/api/admin/stats`
Returns dashboard counters.

### GET `/api/admin/categories`
### POST `/api/admin/categories`
### PUT `/api/admin/categories/:id`
### DELETE `/api/admin/categories/:id`

Category body:

```json
{
  "name": "Desserts",
  "description": "Cakes and sweets"
}
```

### GET `/api/admin/menu-items`
### POST `/api/admin/menu-items`
### PUT `/api/admin/menu-items/:id`
### DELETE `/api/admin/menu-items/:id`

Menu item body:

```json
{
  "categoryId": 1,
  "name": "Traditional Macchiato",
  "description": "Rich Ethiopian-style macchiato",
  "price": 60,
  "imageUrl": "https://...",
  "available": true
}
```

### GET `/api/admin/inquiries`
### PATCH `/api/admin/inquiries/:id/status`

```json
{
  "status": "contacted"
}
```

Allowed statuses: `new`, `contacted`, `closed`.

### GET `/api/admin/reservations`
### PATCH `/api/admin/reservations/:id/status`

```json
{
  "status": "confirmed"
}
```

Allowed statuses: `pending`, `confirmed`, `cancelled`.
