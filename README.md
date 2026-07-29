# Phase 1: Dynamic Full-Stack Developer Portfolio

A professional, responsive, dynamic, and aesthetic full-stack developer portfolio application built with React, Vite, Node.js, Express, Tailwind CSS, Framer Motion, GSAP, Lenis, and MongoDB Atlas cloud database.

---

## Technical Architecture & Stack

### Frontend
- **Framework & Tooling**: React 18, Vite
- **Language**: JavaScript (ES6+)
- **Routing**: React Router DOM (v6)
- **Styling**: Tailwind CSS (Utility-first, Glassmorphic UI tokens)
- **Animations**: Framer Motion, GSAP (ScrollTrigger & timeline animations)
- **Smooth Scroll**: Lenis (`@studio-freight/lenis`)
- **HTTP Client**: Axios
- **Icons**: React Icons (Si, Hi, Fa)
- **State & Theme**: Context API (`ThemeContext` for Light, Dark, System preference with zero flash)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas Cloud Database (`portfolio_db`)
- **ODM**: Mongoose 8
- **Security & Rate Limiting**: Helmet, CORS, Express Rate Limit, Mongo input sanitization, Express Validator
- **Email Dispatch**: Nodemailer
- **Environment Management**: dotenv

### Cloud Infrastructure & Deployment
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Render
- **Cloud Database**: MongoDB Atlas
- **Image Storage**: Cloudinary-ready schemas

---

## Critical Database Notice
This application **strictly requires a MongoDB Atlas cloud database** (`portfolio_db`). It does **not** use local MongoDB, `127.0.0.1`, Docker containers, or in-memory mock databases. Running the frontend and backend locally connects to MongoDB Atlas via `MONGODB_URI`.

---

## Detailed Directory Structure

```text
portfolio/
├── frontend/
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── resume.pdf
│   │   └── vercel.json
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── CustomCursor.jsx
│   │   │   │   ├── ScrollProgress.jsx
│   │   │   │   ├── ScrollToTop.jsx
│   │   │   │   ├── PageLoader.jsx
│   │   │   │   ├── SectionSkeleton.jsx
│   │   │   │   ├── ProjectCardSkeleton.jsx
│   │   │   │   ├── ErrorState.jsx
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   ├── RetryButton.jsx
│   │   │   │   └── ImageFallback.jsx
│   │   │   ├── layout/
│   │   │   ├── animations/
│   │   │   │   ├── DynamicSpotlight.jsx
│   │   │   │   ├── ParticleBackground.jsx
│   │   │   │   ├── AnimatedCounter.jsx
│   │   │   │   └── TiltCard.jsx
│   │   │   ├── home/
│   │   │   │   ├── HeroSection.jsx
│   │   │   │   ├── StatsSection.jsx
│   │   │   │   ├── AboutPreview.jsx
│   │   │   │   ├── FeaturedSkills.jsx
│   │   │   │   ├── FeaturedProjects.jsx
│   │   │   │   ├── ExperiencePreview.jsx
│   │   │   │   ├── ServicesPreview.jsx
│   │   │   │   ├── CertificatesPreview.jsx
│   │   │   │   └── ContactCTA.jsx
│   │   │   ├── projects/
│   │   │   │   ├── ProjectCard.jsx
│   │   │   │   ├── ProjectFilter.jsx
│   │   │   │   └── ScreenshotLightbox.jsx
│   │   │   └── contact/
│   │   │       └── ContactForm.jsx
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── hooks/
│   │   │   ├── useLenis.js
│   │   │   ├── useTheme.js
│   │   │   ├── useFetch.js
│   │   │   └── useAnalytics.js
│   │   ├── layouts/
│   │   │   └── PublicLayout.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── AboutPage.jsx
│   │   │   ├── SkillsPage.jsx
│   │   │   ├── ProjectsPage.jsx
│   │   │   ├── ProjectDetailsPage.jsx
│   │   │   ├── ExperiencePage.jsx
│   │   │   ├── ServicesPage.jsx
│   │   │   ├── CertificatesPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   └── ErrorPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   ├── analytics.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .env
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
└── backend/
    ├── config/
    │   ├── database.js
    │   └── cloudinary.js
    ├── controllers/
    │   ├── publicController.js
    │   ├── projectController.js
    │   ├── contactController.js
    │   └── analyticsController.js
    ├── middleware/
    │   ├── errorMiddleware.js
    │   ├── validationMiddleware.js
    │   ├── rateLimitMiddleware.js
    │   └── notFoundMiddleware.js
    ├── models/
    │   ├── Admin.js
    │   ├── Profile.js
    │   ├── Project.js
    │   ├── Skill.js
    │   ├── Experience.js
    │   ├── Education.js
    │   ├── Service.js
    │   ├── Certificate.js
    │   ├── Blog.js
    │   ├── Contact.js
    │   ├── Testimonial.js
    │   ├── SiteSetting.js
    │   ├── Analytics.js
    │   └── ActivityLog.js
    ├── routes/
    │   ├── publicRoutes.js
    │   ├── projectRoutes.js
    │   ├── contactRoutes.js
    │   └── analyticsRoutes.js
    ├── scripts/
    │   └── seedCloudDatabase.js
    ├── services/
    │   └── emailService.js
    ├── utils/
    │   ├── asyncHandler.js
    │   ├── apiResponse.js
    │   └── slugify.js
    ├── validators/
    │   └── contactValidator.js
    ├── .env.example
    ├── .env
    ├── .gitignore
    ├── package.json
    └── server.js
```

---

## MongoDB Atlas Setup Instructions

1. **Sign Up / Sign In**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and log in.
2. **Create Project**: Create an Atlas project named `Portfolio`.
3. **Deploy Cluster**: Create a free Shared M0 Cluster.
4. **Database Access**: Under **Security -> Database Access**, create a user (e.g. `mushrafmohamed77_db_user`) with a strong password.
5. **Network Access**: Under **Security -> Network Access**, add IP address `0.0.0.0/0` (Allow Access From Anywhere) for initial development or Render deployment servers.
6. **Database Creation**: Navigate to **Data Explorer** and create database `portfolio_db`.
7. **Create Collections**: Ensure the following 14 explicit collections are created/prepared:
   - `admins`
   - `profiles`
   - `projects`
   - `skills`
   - `experiences`
   - `education`
   - `services`
   - `certificates`
   - `blogs`
   - `contacts`
   - `testimonials`
   - `siteSettings`
   - `analytics`
   - `activityLogs`
8. **Connection String**: Copy your SRV URI from Atlas:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio_db?retryWrites=true&w=majority
   ```
9. Store `MONGODB_URI` in `portfolio/backend/.env`.

---

## Environment Variables Configuration

### Backend Environment Variables (`portfolio/backend/.env`)

```env
NODE_ENV=development
PORT=5000

MONGODB_URI=mongodb+srv://mushrafmohamed77_db_user:FX8hoFjZUnVPxANL@cluster0.1ds5dd0.mongodb.net/portfolio_db?retryWrites=true&w=majority

FRONTEND_URL=http://localhost:5173
PRODUCTION_FRONTEND_URL=https://your-portfolio.vercel.app

CLOUDINARY_CLOUD_NAME=demo_cloud
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=demo_secret

EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=587
EMAIL_USER=demo_user
EMAIL_PASSWORD=demo_password
EMAIL_FROM=contact@portfolio.dev

ANALYTICS_HASH_SECRET=portfolio_super_secret_hash_key_2026
```

### Frontend Environment Variables (`portfolio/frontend/.env`)

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For production (Vercel):

```env
VITE_API_BASE_URL=https://your-backend.onrender.com/api
```

---

## Seeding Cloud Database

To seed initial portfolio records (Profile, Site Settings, Skills, Projects, Experience, Education, Services, Certificates) into MongoDB Atlas:

```bash
cd portfolio/backend
npm run seed:cloud
```

Terminal Output:
```text
Connected to MongoDB Atlas.
Profile data inserted or updated.
Site settings inserted or updated.
Projects inserted or updated.
Skills inserted or updated.
Experience inserted or updated.
Education inserted or updated.
Services inserted or updated.
Certificates inserted or updated.
Cloud database seeding completed.
MongoDB connection closed.
```

---

## Running Locally

### Start Backend Server (Port 5000)

```bash
cd portfolio/backend
npm start
```

### Start Frontend Server (Port 5173)

```bash
cd portfolio/frontend
npm run dev
```

Visit in browser: `http://localhost:5173`

---

## Deployment Configuration

### 1. Render Deployment (Backend)
- **Root Directory**: `portfolio/backend`
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  - `NODE_ENV`: `production`
  - `MONGODB_URI`: `<Your MongoDB Atlas connection string>`
  - `FRONTEND_URL`: `<Your Vercel deployment URL>`
  - `PRODUCTION_FRONTEND_URL`: `<Your Vercel deployment URL>`

### 2. Vercel Deployment (Frontend)
- **Root Directory**: `portfolio/frontend`
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_BASE_URL`: `https://your-backend.onrender.com/api`
- **SPA Routing**: `public/vercel.json` provides rewrite rules ensuring React Router DOM paths work on direct refresh.

---

## Production Security Notes
- Express Rate Limit prevents brute-force requests on Contact API (`5 requests/hr`) and Analytics (`60 requests/min`).
- Visitor IP addresses are hashed using `crypto.createHmac("sha256", secret)` before saving to Atlas analytics.
- Helmet security headers and CORS strict origin matching prevent unauthorized API access.

---

## Future Phase 2 Roadmap
- Admin authentication dashboard (`admins` collection with JWT tokens).
- Dynamic CMS control panel for managing projects, skills, services, and certificates without code updates.
- Blog post manager (`blogs` collection) and client testimonial approval workflow (`testimonials` collection).
- System audit log viewer (`activityLogs` collection).
