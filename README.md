# Anuj — Developer Portfolio

A responsive static portfolio with a Vercel serverless endpoint for the project list.

## Run locally

```powershell
npm install
npx vercel dev
```

## Update and deploy

From the project root in PowerShell:

```powershell
git status
git add .
git commit -m "Update portfolio content"
git push origin main
```

If this Git repository is connected to the Vercel project, pushing to `main` triggers a production deployment automatically. Check the deployment in the Vercel dashboard.

## Assets

- `assets/profile/` — profile photo
- `assets/projects/` — project screenshots (add actual app screenshots here when available)
- `assets/certificates/` — certificate images
- `assets/resume/` — resume PDF

Project names were taken from the folder names visible in the uploaded Project-FILE screenshot. Descriptions are short summaries inferred from those names, not verified technical documentation. Add repository/live-demo URLs to `api/index.js` when available.
