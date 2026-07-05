# 🚀 Neoteric Technologies — Full Stack Web Platform

> **Release: MVP v1.0** | A full-stack company website with a dynamic admin dashboard, REST API backend, and public-facing frontend.

[![Live Demo - Home](https://img.shields.io/badge/🌐_Live_Demo-Home_Page-4F46E5?style=for-the-badge)](https://full-stack-project-eight-ruby.vercel.app/pages/home.html)
[![Live Demo - Admin](https://img.shields.io/badge/🔐_Admin-Dashboard_Login-6D28D9?style=for-the-badge)](https://full-stack-project-eight-ruby.vercel.app/dashboard/dashboard-login.html)
[![API Status](https://img.shields.io/badge/⚡_API-Railway_Live-22C55E?style=for-the-badge)](https://fullstackproject-production-c3bd.up.railway.app/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [System Design](#system-design)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Features](#features)
- [Authentication System](#authentication-system)
- [API Reference](#api-reference)
- [Environment Variables](#environment-variables)
- [Local Development](#local-development)
- [Deployment](#deployment)
- [Roadmap](#roadmap)

---

## Overview

**Neoteric Technologies** is a professional company web platform consisting of:

- 🌐 **Public Frontend** — Company website with services, projects, team, blog, and contact pages
- 🔐 **Admin Dashboard** — Secure CMS panel to manage all website content
- ⚡ **REST API Backend** — Node.js/Express server connected to MongoDB Atlas

> ⚠️ **Admin Access Notice:** The admin dashboard requires valid credentials. The login page is accessible publicly, but all dashboard functionality is protected behind JWT authentication. Contact the system administrator for access.

---

## System Design

```
┌─────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                      │
│                                                         │
│  ┌─────────────────────┐    ┌────────────────────────┐  │
│  │   Public Website     │    │    Admin Dashboard     │  │
│  │  (Vanilla HTML/CSS/  │    │  (Vanilla HTML/CSS/JS) │  │
│  │       JS)            │    │   Protected by JWT     │  │
│  └──────────┬──────────┘    └───────────┬────────────┘  │
│             │                           │                │
│             └──────────┬────────────────┘                │
└────────────────────────┼────────────────────────────────┘
                         │ HTTPS REST API Calls
                         ▼
┌─────────────────────────────────────────────────────────┐
│                      API LAYER (Railway)                  │
│                                                         │
│   Express.js Server                                     │
│   ├── Auth Middleware (JWT + Token Blacklist)           │
│   ├── Role-Based Access Control (Admin/User)           │
│   ├── CORS Protection                                   │
│   └── Nodemailer (Contact Email)                       │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   DATABASE LAYER                         │
│              MongoDB Atlas (Cloud)                       │
│   Collections: Users, Services, Projects, Team,         │
│                Blogs, Messages, Settings                 │
└─────────────────────────────────────────────────────────┘
```

---

## Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express.js v5** | Web framework |
| **MongoDB + Mongoose** | Database & ODM |
| **JWT (jsonwebtoken)** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Nodemailer** | Email notifications |
| **node-cache** | In-memory token blacklist |
| **dotenv** | Environment variable management |

### Frontend
| Technology | Purpose |
|---|---|
| **HTML5** | Page structure |
| **Vanilla CSS** | Styling & animations |
| **Vanilla JavaScript** | Dynamic behavior & API calls |
| **Chart.js** | Dashboard analytics charts |
| **Google Fonts (Inter)** | Typography |

### Infrastructure
| Service | Purpose |
|---|---|
| **Railway** | Backend hosting (Node.js) |
| **Vercel / Netlify** | Frontend hosting (Static) |
| **MongoDB Atlas** | Cloud database |
| **GitHub** | Version control & CI/CD |

---

## Project Architecture

```
FullStackProject/
│
├── BackEnd/                        # Node.js REST API Server
│   ├── config/
│   │   ├── db.js                   # MongoDB connection
│   │   └── seed.js                 # Database seeder
│   ├── controllers/
│   │   ├── authController.js       # Login, logout, profile
│   │   ├── blogController.js       # Blog CRUD
│   │   ├── contactController.js    # Contact form & email
│   │   ├── projectController.js    # Projects CRUD
│   │   ├── serviceController.js    # Services CRUD
│   │   ├── settingsController.js   # Site settings CRUD
│   │   └── teamMemberController.js # Team CRUD
│   ├── middleware/
│   │   ├── authMiddleware.js       # JWT protect + role authorize
│   │   └── tokenBlacklist.js      # Logout token invalidation
│   ├── models/
│   │   ├── User.js                 # Admin user schema
│   │   ├── Blog.js                 # Blog post schema
│   │   ├── Message.js              # Contact message schema
│   │   ├── Project.js              # Portfolio project schema
│   │   ├── Service.js              # Service schema
│   │   ├── Settings.js             # Site settings schema
│   │   └── TeamMember.js           # Team member schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── blogRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── settingsRoutes.js
│   │   └── teamMemberRoutes.js
│   ├── utils/
│   │   └── mailer.js               # Nodemailer email utility
│   ├── server.js                   # App entry point
│   └── package.json
│
├── Frontend/                       # Static Website
│   ├── pages/                      # Public-facing pages
│   │   ├── home.html
│   │   ├── about-us.html
│   │   ├── services.html
│   │   ├── our-work.html
│   │   ├── blog.html
│   │   ├── team.html
│   │   └── contact-us.html
│   ├── dashboard/                  # Admin dashboard pages
│   │   ├── dashboard-login.html
│   │   ├── dashboard-overview.html
│   │   ├── dashboard-services.html
│   │   ├── dashboard-projects.html
│   │   ├── dashboard-team.html
│   │   ├── dashboard-blog.html
│   │   ├── dashboard-messages.html
│   │   └── dashboard-settings.html
│   ├── js/
│   │   ├── env.js                  # API base URL config
│   │   ├── dashboard_js/           # Dashboard-specific scripts
│   │   └── publicPages_js/         # Public pages API scripts
│   ├── css/                        # Stylesheets
│   ├── images/                     # Static assets
│   └── index.html                  # Root redirect
│
├── netlify.toml                    # Netlify deploy config
└── README.md
```

---

## Features

### 🌐 Public Website
- **Home Page** — Dynamic hero, services overview, portfolio highlights, team section
- **Services Page** — Full services listing loaded from CMS
- **Portfolio / Our Work** — Project showcase with dynamic data
- **Team Page** — Team members loaded from backend
- **Blog Page** — Blog posts with dynamic content
- **Contact Page** — Contact form with email notification + dashboard storage
- **Site Settings** — Company info, social links, and branding managed via dashboard

### 🔐 Admin Dashboard
- **Overview** — Analytics charts and statistics (Chart.js)
- **Services Management** — Add, edit, delete services
- **Projects Management** — Add, edit, delete portfolio projects
- **Team Management** — Add, edit, delete team members with role management
- **Blog Management** — Full blog post CRUD with category, status, and author
- **Messages Inbox** — View contact form submissions, mark as read, reply via email
- **Settings** — Update company info, social media links, and site branding
- **Profile Popup** — View logged-in user info

---

## Authentication System

The platform uses a **JWT-based stateless authentication** system with **token blacklisting** for secure logout.

### Flow
```
1. POST /api/auth/login
   └── Validates credentials → Returns JWT token

2. Client stores token in localStorage
   └── Attaches to every request as: Authorization: Bearer <token>

3. authMiddleware.protect()
   ├── Verifies JWT signature
   ├── Checks token against blacklist cache (revoked tokens)
   └── Attaches req.user to the request

4. authMiddleware.authorize('admin')
   └── Checks req.user.role against allowed roles

5. POST /api/auth/logout
   └── Adds token to in-memory blacklist cache → Token is revoked immediately
```

### Security Measures (Current MVP)
- ✅ Password hashing with **bcryptjs** (salted, industry-standard)
- ✅ JWT token expiration
- ✅ Token blacklisting on logout (in-memory cache)
- ✅ Role-based access control (RBAC)
- ✅ Protected routes — all admin operations require valid token
- ✅ CORS protection
- ✅ Unhandled rejection handling to prevent server crashes

---

## API Reference

Base URL: `https://fullstackproject-production-c3bd.up.railway.app/api`

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/auth/login` | Public | Admin login |
| POST | `/auth/logout` | Private | Logout & revoke token |
| GET | `/auth/me` | Private | Get current user |

### Services
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/services` | Public |
| POST | `/services` | Admin |
| PUT | `/services/:id` | Admin |
| DELETE | `/services/:id` | Admin |

### Projects
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/projects` | Public |
| POST | `/projects` | Admin |
| PUT | `/projects/:id` | Admin |
| DELETE | `/projects/:id` | Admin |

### Team
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/team` | Public |
| POST | `/team` | Admin |
| PUT | `/team/:id` | Admin |
| DELETE | `/team/:id` | Admin |

### Blog
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/blogs` | Public |
| POST | `/blogs` | Admin |
| PUT | `/blogs/:id` | Admin |
| DELETE | `/blogs/:id` | Admin |

### Contact
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/contact` | Public |
| GET | `/contact` | Admin |
| DELETE | `/contact/:id` | Admin |
| PUT | `/contact/:id/status` | Admin |
| POST | `/contact/:id/reply` | Admin |

### Settings
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/settings` | Public |
| PUT | `/settings` | Admin |

---

## Environment Variables

### Backend (`.env`)

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/<dbname>
JWT_SECRET=your_jwt_secret_key
ADMIN_EMAIL=your-email@gmail.com
ADMIN_PASSWORD=your-gmail-app-password
```

### Frontend (`js/env.js`)

```js
const ENV = {
  API_BASE_URL: 'https://fullstackproject-production-c3bd.up.railway.app/api'
};
```

---

## Local Development

### Prerequisites
- Node.js v18+
- MongoDB Atlas account or local MongoDB
- Gmail account with App Password enabled

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/A422789/FullStackProject.git
cd FullStackProject

# 2. Install backend dependencies
cd BackEnd
npm install

# 3. Create .env file and fill in your variables
# (see Environment Variables section above)

# 4. Start the backend server
npm run dev

# 5. Open Frontend
# Open Frontend/pages/home.html in your browser
# Or use Live Server extension in VS Code

# 6. For local API, update Frontend/js/env.js:
# API_BASE_URL: 'http://localhost:5000/api'
```

---

## Deployment

### Backend → Railway
- Root directory: `BackEnd/`
- Auto-deploys on every `git push` to `main`
- Environment variables configured in Railway Variables dashboard

### Frontend → Vercel
- Publish directory: `Frontend/`
- Auto-deploys on every `git push` to `main`
- Zero-config static hosting

---

## Roadmap

> The following features are planned for upcoming releases:

### 🔒 Security Enhancements
- [ ] **HTTP-only Cookies** — Move JWT from localStorage to HTTP-only cookies to prevent XSS attacks
- [ ] **Hybrid Session-Token Auth** — Combine short-lived JWT with refresh tokens stored in HTTP-only cookies
- [ ] **Rate Limiting** — `express-rate-limit` on login and API endpoints to prevent brute-force attacks
- [ ] **Helmet.js** — HTTP security headers middleware
- [ ] **Input Sanitization** — `express-mongo-sanitize` to prevent NoSQL injection
- [ ] **CSRF Protection** — Cross-site request forgery tokens for state-changing requests

### 📧 Email System
- [ ] **Fix Production Email** — Migrate from SMTP (blocked on cloud platforms) to HTTP-based transactional email API
- [ ] **Styled Email Templates** — HTML email templates for contact replies and notifications

### 📁 Media & Content
- [ ] **Image Uploads** — Cloudinary or AWS S3 integration for team photos, project images, and blog thumbnails
- [ ] **Rich Text Editor** — Blog post editor with full formatting support

### 📊 Logging & Monitoring
- [ ] **Winston Logger** — Structured logging with daily rotating log files
- [ ] **Morgan HTTP Logger** — Request/response logging middleware
- [ ] **Error Tracking** — Sentry integration for production error monitoring

### 👤 User Management
- [ ] **Multi-Admin Support** — Invite and manage multiple admin users
- [ ] **Password Reset Flow** — Forgot password with email OTP
- [ ] **Admin Profile Update** — Change name, email, and password from dashboard

### 🌍 Frontend
- [ ] **Multi-language Support** — Arabic / English toggle
- [ ] **SEO Optimization** — Meta tags, Open Graph, sitemap.xml
- [ ] **Dark Mode** — Theme toggle for public website

---

## License

This project is proprietary and confidential. All rights reserved © 2026 Neoteric Technologies.

---

<div align="center">
  <strong>Built with ❤️ by the Neoteric Technologies Development Team</strong>
</div>
