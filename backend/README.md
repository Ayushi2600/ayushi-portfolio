# 🚀 Portfolio Backend API

A production-ready REST API built with **Node.js**, **Express**, **Prisma**, **PostgreSQL**, and **JWT** — designed as a portfolio showcase project.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Authentication** | Signup, Login, Logout, JWT access + refresh tokens |
| **Security** | bcrypt passwords, Helmet headers, CORS, Rate limiting |
| **Role-based Access** | USER / ADMIN roles with route-level guards |
| **Input Validation** | Zod schemas on every mutation endpoint |
| **File Upload** | Avatar upload via Multer (JPEG/PNG/WebP, 2 MB limit) |
| **Email** | Verification email + Password reset via Nodemailer |
| **Logging** | Winston — colored dev console + JSON file logs in prod |
| **Error Handling** | Global error middleware (Prisma, JWT, Zod, generic) |
| **Database** | PostgreSQL via Prisma ORM with migrations |

---

## 📁 Folder Structure

```
backend/
├── prisma/
│   └── schema.prisma          # DB models: User, Token
├── src/
│   ├── config/
│   │   ├── db.js              # Prisma client singleton
│   │   └── env.js             # Validated environment variables
│   ├── controllers/
│   │   ├── auth.controller.js # Thin handlers → call services
│   │   └── user.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js      # JWT verification
│   │   ├── role.middleware.js      # ADMIN/USER guard
│   │   ├── validate.middleware.js  # Zod request validation
│   │   ├── error.middleware.js     # Global error handler
│   │   ├── rateLimiter.middleware.js
│   │   └── upload.middleware.js    # Multer avatar upload
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   └── admin.routes.js
│   ├── schemas/
│   │   ├── auth.schema.js     # Zod schemas for auth
│   │   └── user.schema.js     # Zod schemas for profile
│   ├── services/
│   │   ├── auth.service.js    # Business logic: auth
│   │   └── user.service.js    # Business logic: users
│   ├── utils/
│   │   ├── jwt.util.js        # Sign/verify JWT tokens
│   │   ├── password.util.js   # bcrypt hash/compare
│   │   ├── response.util.js   # Standardised JSON responses
│   │   ├── email.util.js      # Nodemailer + HTML templates
│   │   └── logger.js          # Winston logger
│   └── app.js                 # Express app configuration
├── uploads/                   # Avatar files (git-ignored)
├── logs/                      # Log files (git-ignored)
├── server.js                  # Entry point + graceful shutdown
├── .env.example               # Copy to .env and fill in values
└── package.json
```

---

## ⚙️ Setup

### 1. Prerequisites
- Node.js ≥ 18
- PostgreSQL running locally (or any hosted DB)

### 2. Install
```bash
cd backend
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` and set at minimum:
```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/portfolio_db?schema=public"
JWT_ACCESS_SECRET=your_access_secret_here
JWT_REFRESH_SECRET=your_refresh_secret_here
```

### 4. Run Migrations
```bash
npm run db:migrate
# When prompted, give the migration a name like: init
```

### 5. Start the Server
```bash
npm run dev   # development (auto-restart with nodemon)
npm start     # production
```

Server starts on `http://localhost:5000`

### 6. (Optional) Open Prisma Studio
```bash
npm run db:studio   # visual DB browser at http://localhost:5555
```

---

## 🌐 API Endpoints

### Base URL: `http://localhost:5000/api`

### Health Check
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | No | API status check |

---

### Authentication — `/api/auth`

| Method | Endpoint | Auth | Body | Description |
|--------|----------|------|------|-------------|
| POST | `/signup` | No | `{ name, email, password }` | Register new user |
| POST | `/login` | No | `{ email, password }` | Login, returns tokens |
| POST | `/logout` | ✅ | `{ refreshToken }` | Invalidate refresh token |
| POST | `/refresh-token` | No | `{ refreshToken }` | Get new access token |
| GET  | `/verify-email/:token` | No | — | Verify email address |
| POST | `/forgot-password` | No | `{ email }` | Send password reset email |
| POST | `/reset-password` | No | `{ token, password }` | Reset password |

---

### User Profile — `/api/users`
> All routes require `Authorization: Bearer <access_token>`

| Method | Endpoint | Body / Params | Description |
|--------|----------|--------------|-------------|
| GET | `/me` | — | Get current user profile |
| PUT | `/me` | `{ name }` | Update profile |
| POST | `/me/avatar` | `form-data: avatar (file)` | Upload profile image |

---

### Admin — `/api/admin`
> Requires ADMIN role

| Method | Endpoint | Params | Description |
|--------|----------|--------|-------------|
| GET | `/users` | `?page=1&limit=10` | List all users (paginated) |
| DELETE | `/users/:id` | `:id` | Delete a user |

---

## 📐 Request / Response Format

All responses follow this standard shape:

**Success:**
```json
{
  "success": true,
  "message": "Logged in successfully.",
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": { "email": "Invalid email address" }
}
```

---

## 🔐 Authentication Flow

```
1. POST /api/auth/signup  → creates user, sends verification email
2. POST /api/auth/login   → returns { accessToken, refreshToken, user }
3. Use accessToken in header: Authorization: Bearer <token>
4. When accessToken expires (15 min): POST /api/auth/refresh-token
5. POST /api/auth/logout  → deletes refresh token from DB
```

---

## 🧪 Quick Test (curl)

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Ayushi","email":"ayushi@test.com","password":"Test@1234"}'

# Login (save the accessToken from the response)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ayushi@test.com","password":"Test@1234"}'

# Get profile
curl http://localhost:5000/api/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# Update name
curl -X PUT http://localhost:5000/api/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ayushi Updated"}'

# Upload avatar
curl -X POST http://localhost:5000/api/users/me/avatar \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "avatar=@/path/to/photo.jpg"
```

---

## 🛡️ Security Checklist

- ✅ Passwords hashed with bcrypt (12 salt rounds)
- ✅ JWTs signed with separate access/refresh secrets
- ✅ Short-lived access tokens (15m), rotated refresh tokens (7d)
- ✅ Passwords never returned in any response
- ✅ Helmet security headers
- ✅ CORS restricted to CLIENT_URL
- ✅ Rate limiting on auth endpoints (10 req/15 min)
- ✅ Input sanitized via Zod before hitting service layer
- ✅ SQL injection impossible via Prisma's parameterized queries

---

## 🧱 Tech Stack

| Tool | Purpose |
|---|---|
| Express.js | Web framework |
| Prisma | ORM for PostgreSQL |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT auth |
| Zod | Schema validation |
| Multer | File upload |
| Nodemailer | Email sending |
| Winston | Logging |
| Helmet | Security headers |
| express-rate-limit | Rate limiting |
| Morgan | HTTP request logging |
