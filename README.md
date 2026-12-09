# Anuj Biswal — Static Developer Portfolio

A responsive React + Vite + TypeScript portfolio. It is **100% static**: no backend, database, API, authentication, admin dashboard, or environment variables.

## Structure

```text
my-portfolio-main/
├── frontend/
│   ├── public/
│   │   ├── assets/
│   │   │   ├── profile/profile.jpg
│   │   │   ├── projects/
│   │   │   ├── certificates/
│   │   │   └── resume/Anuj_Biswal_Resume.pdf
│   │   ├── favicon.svg
│   │   └── _redirects
│   ├── src/
│   │   ├── components/Navbar.tsx
│   │   ├── pages/Home.tsx
│   │   ├── styles/global.css
│   │   ├── content.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── netlify.toml
│   └── package.json
└── README.md
```

## Manage portfolio content

Edit `frontend/src/content.ts`. This file contains the profile, introduction, contact details, social links, skills, projects, education, experience, and certifications. Replace the existing sample details with verified information.

### Profile photo
Copy a square image to `frontend/public/assets/profile/profile.jpg`. The existing profile card loads it automatically. If you prefer another filename, update `site.profileImage` in `content.ts`.

### Résumé PDF
Copy your PDF to `frontend/public/assets/resume/Anuj_Biswal_Resume.pdf`. The hero button downloads the PDF directly from the static site. To use a different filename, update `site.resume` in `content.ts`. The PDF must exist at build/deploy time.

### Project screenshots
Copy screenshots into `frontend/public/assets/projects/`. Set each project's `image` to a path such as `/assets/projects/my-project.jpg` and update its description, technologies, GitHub URL, and demo URL in `content.ts`. Use an empty string for `demo` if no live deployment exists.

### Certificates and experience
Add entries to the `certifications` and `experience` arrays in `content.ts`. Put certificate images in `frontend/public/assets/certificates/`. The certificates section appears when at least one certificate is configured.

## Local development

Requires Node.js 20 LTS or newer:

```bash
cd frontend
npm install
npm run dev
```

## Production checks

```bash
cd frontend
npm run typecheck
npm run build
npm run preview
```

The production site is written to `frontend/dist/`.

## Netlify deployment

Set the Netlify build settings as follows:

- **Base directory:** `frontend`
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Environment variables:** none
- **Functions/backend:** none

The root `netlify.toml` and `frontend/public/_redirects` files provide the SPA fallback. This portfolio uses in-page navigation and needs no server-side routing.

## Before publishing

- Add your real public email to `site.email` (leave empty to hide email actions until set).
- Confirm the GitHub and LinkedIn URLs.
- Add your profile photo and current résumé PDF.
- Add screenshots for projects and confirm repository/live-demo links.
- Verify education, skills, and achievement details before publishing.
