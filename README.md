# Anuj Biswal — Full-Stack Developer Portfolio

A dark, responsive React portfolio with an Express/SQLite API and a protected admin dashboard. Portfolio content is stored in SQLite and can be managed without editing frontend source files.

## Stack

- Frontend: React, Vite, TypeScript, React Router, Axios, CSS
- Backend: Node.js, Express (JavaScript), SQLite (`better-sqlite3`)
- Security: JWT, bcryptjs, Helmet, CORS, login rate limiting, Multer upload limits

## Folder structure

```text
project/
├── frontend/
│   ├── public/assets/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── admin/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── config/
│   │   ├── database/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Requirements

Install Node.js 20 LTS or newer. Use two PowerShell terminals, one for each application.

## 1. Backend setup (PowerShell)

```powershell
cd .\backend
Copy-Item .env.example .env
```

Open `backend/.env` and set a unique JWT secret (at least 32 characters) and a strong admin password. Example only — replace these values:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=replace_with_a_random_secret_at_least_32_characters
JWT_EXPIRES_IN=8h
ADMIN_USERNAME=admin
ADMIN_PASSWORD=use_a_strong_unique_password
```

Then install and start:

```powershell
npm install
npm run dev
```

The database is created automatically at `backend/data/portfolio.sqlite`. The first admin account is created on startup when `ADMIN_PASSWORD` is set and that username does not already exist. Changing the environment password later does not overwrite an existing admin password.

## 2. Frontend setup (second PowerShell terminal)

```powershell
cd .\frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

If the API is hosted somewhere other than `http://localhost:5000/api`, create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000/api
```

Restart Vite after changing environment variables.

## 3. Admin dashboard

Open `http://localhost:5173/admin/login` and sign in using `ADMIN_USERNAME` and `ADMIN_PASSWORD` from the backend `.env` file. The dashboard supports projects, skills, experience, education, certifications, contact messages, profile settings, and résumé upload. Project images can be uploaded from the project editor area; the resulting `/uploads/...` path can be placed in the project's Image field.

Uploaded files are stored in `backend/uploads`. SQLite data is stored in `backend/data`. Back up both folders.

## 4. Build and checks

Frontend production build and TypeScript check:

```powershell
cd .\frontend
npm run typecheck
npm run build
```

Backend start check:

```powershell
cd .\backend
npm start
```

Backend test command:

```powershell
npm test
```

No automated integration test suite has been added yet. Before deployment, manually verify login, unauthorized access, CRUD, file uploads, contact submission, and persistence after restarting the backend.

## API overview

Public:

- `GET /api/settings`
- `GET /api/public/projects|skills|experience|education|certifications`
- `POST /api/contact`
- `POST /api/auth/login`

Protected (send `Authorization: Bearer <token>`):

- `GET /api/admin/overview`
- `GET|POST /api/admin/projects|skills|experience|education|certifications`
- `PUT|DELETE /api/admin/:table/:id`
- `GET /api/admin/messages`
- `PATCH|DELETE /api/admin/messages/:id` (PATCH uses `/read`)
- `PUT /api/admin/settings`
- `POST /api/admin/upload/:kind` (`resume` or `image`; multipart field name `file`)

## Notes before production

- Use HTTPS and a strong, unique JWT secret and admin password.
- Restrict `CLIENT_ORIGIN` to the deployed frontend origin.
- Add a dedicated admin password-change flow and token revocation strategy before a public production launch.
- Store uploaded files on persistent storage and add malware scanning if accepting public uploads.
- The contact endpoint has validation; add a CAPTCHA or stronger abuse controls before exposing it publicly.
- The portfolio's starter profile content is editable in the dashboard. Replace the email, resume, profile photo, and project records with verified details before publishing.
