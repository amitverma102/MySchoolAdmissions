# The Cambridge School, Dhuri

Responsive school website built with React, TypeScript, Vite and React Router. The initial site is frontend-only: it has no API, database, authentication, or enquiry storage.

## Run locally

```sh
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `VITE_EDUOMNIVA_LOGIN_URL` in `.env.local` to the existing EduOmniva login URL. The website sends families directly to that URL; EduOmniva remains responsible for sign-in, access, and sessions. Set `VITE_ADMISSIONS_FORM_URL` to the admissions application form URL. Admissions calls to action open that form. If either variable is missing, the website explains which setting needs to be configured.

## Content and assets

- School contact details, menu items, homepage statistics, and school pillars are in `src/data/school.json`.
- School pages and presentation are in `src/App.tsx` and `src/styles.css`.
- Static images are in `public/images`.
- Admissions calls to action open the configured external form. The form provider handles submissions.

There is no backend or database configuration. EduOmniva and the admissions form are external services.

## Deploy to Azure Static Web Apps

The GitHub Actions workflow at `../.github/workflows/cambridge-school-azure-static-web-app.yml` builds this project from the repository root and publishes `TheCambridgeDhuri/dist` when changes are pushed to `main`. It also creates preview deployments for pull requests.

To enable deployment:

1. Create an Azure Static Web App and choose **Other** as the deployment source so Azure does not create a duplicate workflow.
2. Copy the app's deployment token and add it to the GitHub repository as the Actions secret `AZURE_STATIC_WEB_APPS_API_TOKEN`.
3. Add `VITE_EDUOMNIVA_LOGIN_URL` and `VITE_ADMISSIONS_FORM_URL` as GitHub Actions repository variables.
4. Commit and push the website and workflow to `main`. GitHub Actions will build and deploy it.

The Azure Static Web Apps configuration is in `public/staticwebapp.config.json`; Vite copies it into `dist` during the build so direct navigation to React routes works.
