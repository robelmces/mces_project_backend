# 🖥️ MCES International — Backend API

Backend server for the MCES International Overseas Agency Management System.  
Handles user authentication, passport/file tracking, job circulars, tour packages, blogs, reviews, gallery, appointments, contact messages, notifications, and live chat.

---

## 🛠️ Backend Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Runtime** | Node.js | — | JavaScript runtime |
| **Framework** | Express.js | 4.19.2 | Web server & API routing |
| **Database** | MongoDB + Mongoose | 8.4.1 | Document database & ODM |
| **Authentication** | JWT (jsonwebtoken) | 9.0.2 | Stateless session tokens |
| **Password Hashing** | bcryptjs | 2.4.3 | Secure password storage |
| **File Uploads** | Multer + Cloudinary | 1.4.5 / 2.2.0 | Image & file handling |
| **Email** | Nodemailer | 10.0.10 | Verification & reset emails |
| **Encryption** | Node crypto (AES-256-CBC) | Built-in | Sensitive data encryption |
| **CORS** | cors | 2.8.5 | Cross-origin requests |
| **Env Config** | dotenv | 16.4.5 | Environment variables |
| **Dev Tool** | nodemon | 3.1.3 | Auto-restart during development |
| **Deployment** | Vercel (serverless) | — | Production hosting |

---

## 📁 Folder Structure

```
mces_project_backend/
├── api/
│   └── index.js              # Vercel serverless entry point (exports Express app)
├── config/
│   ├── db.js                 # MongoDB connection helper (reconnect-safe for serverless)
│   ├── cloudinary.js         # Cloudinary image upload config
│   └── email.js              # Nodemailer transport (Gmail)
├── middleware/
│   ├── auth.js               # JWT auth + admin role guard
│   └── upload.js             # Multer memory storage + Cloudinary upload stream
├── models/
│   ├── User.js               # Users (admin / client), email verification, password reset
│   ├── Passport.js           # Passport / visa file tracking records
│   ├── Package.js            # Tour packages
│   ├── Circular.js           # Job circulars / overseas job postings
│   ├── Slider.js             # Homepage banner images
│   ├── Review.js             # Client testimonials
│   ├── Blog.js               # Blog articles
│   ├── Gallery.js            # Photo gallery images
│   ├── Appointment.js        # Consultant appointment bookings
│   ├── Notification.js       # Admin notifications
│   ├── Message.js            # Live chat messages
│   └── modelHelper.js        # Shared DB query helpers (find, create, update, delete)
├── routes/
│   ├── auth.js               # Register, login, verify-email, forgot/reset password, promote-admin
│   ├── passports.js          # Passport CRUD + public tracking
│   ├── packages.js           # Tour package CRUD
│   ├── circulars.js          # Job circular CRUD
│   ├── sliders.js            # Slider banner CRUD
│   ├── reviews.js            # Review CRUD
│   ├── blogs.js              # Blog CRUD
│   ├── notifications.js      # Notification CRUD (admin)
│   ├── messages.js           # Chat threads & history
│   ├── contact.js            # Contact / appointment form submission
│   ├── gallery.js            # Gallery CRUD
│   ├── appointments.js       # Appointment CRUD + status update
│   └── seed.js               # Database seeding
├── scripts/
│   └── seed.js               # Seed script entry point
├── utils/
│   └── encryption.js         # AES-256-CBC encrypt / decrypt helpers
├── .gitignore
├── make-admin.js             # One-time admin promotion script
├── promote-admin.js          # Promote user to admin helper
├── package.json
├── package-lock.json
├── server.js                 # Express app setup + local server listener
└── vercel.json               # Vercel deployment config
```

---

## 🚀 Environment Variables

Create a `.env` file in the project root:

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret for signing JWT tokens | `your-random-secret` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | `your-cloud` |
| `CLOUDINARY_API_KEY` | Cloudinary API key | `1234567890` |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | `abcdef...` |
| `EMAIL_USER` | Gmail address for sending email | `you@gmail.com` |
| `EMAIL_PASS` | Gmail app password | `your-app-password` |
| `ENCRYPTION_KEY` | 32-char key for AES encryption | `mces_secure_encryption_key_2026!` |
| `NEXT_PUBLIC_SITE_URL` | Frontend URL (for email links) | `https://www.mcesbd.com` |
| `VERCEL` | Set by Vercel in production | `1` |

---

## 🔌 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/register` | Register new user, send verification email | No |
| POST | `/login` | Login, returns JWT token | No |
| GET | `/me` | Get current user from token | Yes (Bearer) |
| POST | `/send-verification` | Re-send email verification link | No |
| GET | `/verify-email/:token` | Verify email address | No |
| POST | `/forgot-password` | Send password reset link | No |
| POST | `/reset-password` | Reset password with token | No |
| POST | `/change-password` | Change password (logged in) | Yes (Bearer) |
| POST | `/promote-admin` | Promote user to admin (secret key) | No |

### Passports (`/api/passports`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/` | Submit new passport record | Yes (Bearer) |
| GET | `/` | List all passports (with optional search) | Yes (Bearer) |
| GET | `/track?passportNumber=X` | Public tracking by passport number | No |
| PATCH | `/:id/status` | Update passport status | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete passport record | Yes (Bearer + admin) |

### Tour Packages (`/api/packages`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List all packages | No |
| GET | `/:id` | Get single package | No |
| POST | `/` | Create package (with image upload) | Yes (Bearer + admin) |
| PUT | `/:id` | Update package | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete package | Yes (Bearer + admin) |

### Job Circulars (`/api/circulars`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List circulars (with filters) | No |
| GET | `/:id` | Get single circular | No |
| POST | `/` | Create circular | Yes (Bearer + admin) |
| PUT | `/:id` | Update circular | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete circular | Yes (Bearer + admin) |

### Sliders (`/api/sliders`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List slider banners | No |
| POST | `/` | Create slider | Yes (Bearer + admin) |
| PUT | `/:id` | Update slider | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete slider | Yes (Bearer + admin) |

### Reviews (`/api/reviews`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List client reviews | No |
| POST | `/` | Add review | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete review | Yes (Bearer + admin) |

### Blogs (`/api/blogs`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List blogs | No |
| GET | `/:id` | Get single blog | No |
| POST | `/` | Create blog | Yes (Bearer + admin) |
| PUT | `/:id` | Update blog | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete blog | Yes (Bearer + admin) |

### Notifications (`/api/notifications`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List notifications | Yes (Bearer + admin) |
| PATCH | `/:id/read` | Mark as read | Yes (Bearer + admin) |
| DELETE | `/clear` | Clear all | Yes (Bearer + admin) |

### Messages / Live Chat (`/api/messages`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/threads` | List chat threads | Yes (Bearer) |
| GET | `/history/:userId` | Get chat history with user | No |
| POST | `/` | Send user message | No |
| POST | `/reply` | Send admin reply | Yes (Bearer + admin) |

### Contact (`/api/contact`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/` | Submit contact / appointment form | No |

### Gallery (`/api/gallery`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List gallery images | No |
| POST | `/` | Add gallery image | Yes (Bearer + admin) |
| PUT | `/:id` | Update gallery item | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete gallery item | Yes (Bearer + admin) |

### Appointments (`/api/appointments`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List appointments | Yes (Bearer + admin) |
| PATCH | `/:id/status` | Update appointment status | Yes (Bearer + admin) |
| DELETE | `/:id` | Delete appointment | Yes (Bearer + admin) |

### Seed (`/api/seed`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/` | Seed database with sample data | No |

---

## 🏗️ Architecture

### High-Level Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                      CLIENT (Next.js Frontend)                      │
│  https://www.mcesbd.com                                             │
└─────────────────────────────────────────────────────────────────────┘
                              │ HTTPS REST API
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│              VERCEL SERVERLESS FUNCTION (@vercel/node)              │
│  api/index.js  →  server.js (Express app)                           │
└─────────────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
   │ Auth Middle │    │ Upload Middle│    │   Routes    │
   │ (JWT verify)│    │ (Multer +    │    │   Controllers│
   │             │    │ Cloudinary)  │    │   (route.js)  │
   └──────┬──────┘    └──────┬──────┘    └──────┬──────┘
          │                  │                  │
          └──────────────────┴──────────────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │  modelHelper.js │
                  │ (Mongoose ODM)  │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │   MongoDB Atlas │
                  │   (Cloud DB)    │
                  └─────────────────┘

External Services:
├── Cloudinary    → Image / file storage (production)
├── Local disk    → /uploads folder (development fallback)
├── Nodemailer → Gmail SMTP → Verification & reset emails
└── JWT           → Stateless auth tokens (7-day expiry)
```

### Request Flow

1. **Client sends HTTP request** to `https://mces-project-backend.vercel.app/api/...` with optional `Authorization: Bearer <token>` header.
2. **Vercel routes** the request to `api/index.js`, which imports and runs the Express app from `server.js`.
3. **`server.js` middleware**:
   - `cors()` — allows cross-origin requests from the frontend.
   - `express.json()` / `express.urlencoded()` — parses request bodies (limit 50MB).
   - `connectDB()` — auto-connects to MongoDB before every `/api` request (required for serverless cold starts).
4. **Route matching** — Express routes the request to the appropriate route file (`routes/auth.js`, `routes/passports.js`, etc.).
5. **Auth middleware** — for protected routes, `auth.js` verifies the JWT token; `admin` guard checks `role === 'admin'`.
6. **Upload middleware** — for routes with file uploads, `upload.js` parses `multipart/form-data` and streams the file to Cloudinary.
7. **Database access** — routes use `modelHelper.js` wrappers around Mongoose models to perform CRUD operations.
8. **Response** — JSON sent back to the client.

### Serverless Considerations

- MongoDB connection is re-established on every request via `connectDB()` because Vercel serverless functions are stateless.
- File uploads use `multer.memoryStorage()` and stream directly to Cloudinary (local disk is not persistent on Vercel).
- The Express app is exported as `module.exports = app` from `server.js` and consumed by `api/index.js` for Vercel.
- Locally, `server.js` starts an HTTP listener on `PORT` (default 5000) unless `VERCEL` env var is set.

---

## 📦 Models Overview

| Model | Key Fields | Purpose |
|-------|-----------|---------|
| **User** | name, email, password (hashed), role (admin\|user), isEmailVerified, verification tokens, reset tokens | Account management & auth |
| **Passport** | holderName, passportNumber, submissionDate, country, status (Submitted\|In Process\|Approved\|Rejected), updatedAt | Passport/visa file tracking |
| **Package** | title, destination, duration, price, imageUrl, description | Tour packages |
| **Circular** | title, country, jobCategory, salaryRange, imageUrl, description | Overseas job postings |
| **Slider** | imageUrl, link, alt text | Homepage banners |
| **Review** | clientName, clientRole, reviewText, rating, imageUrl | Client testimonials |
| **Blog** | title, content, author, imageUrl, createdAt | Blog articles |
| **Gallery** | title, imageUrl, description | Photo gallery |
| **Appointment** | name, email, phone, serviceName, message, status, createdAt | Consultant bookings |
| **Notification** | message, isRead, createdAt | Admin notifications |
| **Message** | userId, senderName, sender (user\|admin), message, createdAt | Live chat |

---

## 🔐 Authentication & Authorization

- **Token**: JWT signed with `JWT_SECRET`, expires in 7 days.
- **Payload**: `{ id: userId, role: 'admin'\|'user' }`.
- **Middleware**:
  - `auth` — verifies token, attaches `req.user`.
  - `admin` — requires `req.user.role === 'admin'`.
- **Routes protected**: All mutation routes (POST/PUT/DELETE/PATCH) for packages, circulars, sliders, reviews, blogs, gallery, appointments, notifications, passport status. Passport creation requires auth; public tracking is open.

---

## 📧 Email Features

- **Email verification** on registration (24-hour token expiry).
- **Password reset** via email (1-hour token expiry).
- Sent via Nodemailer through Gmail SMTP.
- Email templates are in Bengali and English.

---

## 🛡️ Security

- Passwords hashed with bcrypt (salt 10).
- JWT tokens required for protected routes.
- Admin-only routes check user role.
- File upload limited to 10 MB.
- Sensitive fields (e.g., passport numbers) can be encrypted via `utils/encryption.js` (AES-256-CBC).
- CORS enabled for frontend domain.

---

## 🏃‍♂️ Local Setup

```bash
# 1. Clone and enter folder
cd C:\projects\MCES\mces_project_backend

# 2. Install dependencies
npm install

# 3. Create .env file (copy from .env.example if available)
# Add MONGODB_URI, JWT_SECRET, CLOUDINARY_*, EMAIL_*, etc.

# 4. Run in development
npm run dev

# Server runs on http://localhost:5000
```

### One-time admin creation
```bash
node make-admin.js
```
Or register a normal user, then call `POST /api/auth/promote-admin` with the correct secret key.

---

## ☁️ Deployment (Vercel)

1. Push code to GitHub.
2. Import project in Vercel.
3. Add all environment variables in Vercel project settings.
4. Vercel detects `api/index.js` as the serverless entry point (configured in `vercel.json`).
5. Deploy — API available at `https://mces-project-backend.vercel.app`.

---

## 🧪 Testing Checklist

- [ ] Server starts locally on port 5000
- [ ] `/` returns "MCES Platform Backend API is running..."
- [ ] Register → login → get JWT token
- [ ] Protected routes return 401 without token
- [ ] Admin routes return 403 for non-admin users
- [ ] File upload works with Cloudinary configured
- [ ] Email verification and password reset emails send
- [ ] Public passport tracking works without auth
- [ ] Vercel deployment responds to API requests

---

## 📄 License

MIT — free to use, modify, and distribute.