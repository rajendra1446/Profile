# Rajendra Chauhan — Full-Stack Developer Portfolio

Full-stack developer portfolio built with **Next.js 15 (App Router, TypeScript, Tailwind CSS v4)** in `frontend/` and **Node.js, Express 5, and MongoDB Atlas (Mongoose)** in `Backend/`.

## Folder Structure

```text
Profile/
├── Backend/     # REST API (Node.js + Express + MongoDB + JWT Auth + Zod)
└── frontend/    # Web App (Next.js 15 + TypeScript + Tailwind CSS)
```

## Features

- **Dynamic MongoDB-backed portfolio** — Profile, About, Experience, Projects, Skills, and Education are stored in MongoDB and served via REST APIs.
- **Theme Switcher & Custom Cursor** — Dark/Light mode with 4 accent color themes (Amber, Ocean, Violet, Rose) and a smooth desktop cursor point.
- **Interactive Project Case Studies** — Accessible modal dialogs highlighting features, architecture decisions, and technology stacks.
- **Working Contact Form** — Validated inquiry form saved directly to MongoDB with rate limiting.
- **Full Admin Dashboard (`/admin`)** — JWT-authenticated CMS to manage Messages, Profile & About, Experience, Projects, Skills, and Education.
- **Printable A4 Resume (`/resume`)** — Generated dynamically from your portfolio data with Print / Save PDF support.
- **Responsive Design** — Optimized across phones, tablets, and laptops.

## Quick Start

### 1. Configure Environment Variables

Copy the example files and fill in your credentials (never commit `.env` or `.env.local`):

- `Backend/.env` (from `Backend/.env.example`):
  ```env
  PORT=5000
  NODE_ENV=production
  MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/rajendra_portfolio?retryWrites=true&w=majority
  JWT_SECRET=<strong-random-secret>
  CORS_ORIGIN=http://localhost:3000
  ADMIN_EMAIL=<your-admin-email>
  ADMIN_PASSWORD=<your-strong-password>
  ```
- `frontend/.env.local` (from `frontend/.env.example`):
  ```env
  NEXT_PUBLIC_API_URL=http://localhost:5000/api
  ```

### 2. Run Backend (`Backend/`)
```powershell
cd Backend
npm install
npm run seed    # Seed profile, experience, projects, education, skills & admin user
npm run dev     # Starts API on http://localhost:5000
```

### 3. Run Frontend (`frontend/`)
```powershell
cd frontend
npm install
npm run dev     # Starts Next.js app on http://localhost:3000
```

## API Endpoints (`/api`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Server and database health status |
| `GET` | `/portfolio` | Public | Combined portfolio data |
| `GET` | `/projects` | Public | List projects |
| `GET` | `/projects/:slug` | Public | Project details |
| `POST` | `/messages` | Public | Submit contact message |
| `POST` | `/auth/login` | Public | Admin login returning JWT |
| `GET` | `/admin/stats` | Bearer JWT | Dashboard summary counts |
| `PUT` | `/profile` | Bearer JWT | Update profile & highlights |
| `POST/PUT/DELETE` | `/projects` | Bearer JWT | Manage projects |
| `POST/PUT/DELETE` | `/experiences` | Bearer JWT | Manage experience |
| `POST/PUT/DELETE` | `/education` | Bearer JWT | Manage education |
| `POST/PUT/DELETE` | `/skills` | Bearer JWT | Manage skill categories |
| `GET/PATCH/DELETE` | `/messages` | Bearer JWT | Manage contact inquiries |
