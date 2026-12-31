# Publish this project on GitHub

## 1. Create the repository

1. Sign in to GitHub and choose **New repository**.
2. Suggested name: `the-first-day`.
3. Suggested description: `Gamified corporate onboarding prototype with an interactive employee journey and a People Experience supervisor dashboard.`
4. Keep it **Private** until the ownership checklist in `OWNERSHIP-AND-LICENSE.md` is complete.
5. Create it without adding a README, license or `.gitignore` (those files are already in this project).

## 2. Validate and push from the project folder

Open a terminal in the extracted project folder and run a local validation first:

```bash
npm install
npm run build
```

The first install generates `package-lock.json`; keep it in the repository. If the build fails, resolve the errors before publishing. Then replace `YOUR-USERNAME` with your GitHub username:

```bash
git init -b main
git add .
git status
git commit -m "chore: prepare THE FIRST DAY portfolio repository"
git remote add origin https://github.com/YOUR-USERNAME/the-first-day.git
git push -u origin main
```

The first `npm install` generates `package-lock.json`; keep and commit that file so future installs are reproducible. Review `git status` before committing. Do not add `.env`, local data exports, `node_modules`, `dist` or real employee data.

## 3. Recommended repository metadata

- **Description:** Gamified onboarding prototype with an interactive employee journey and a People Experience supervisor dashboard.
- **Topics:** `react`, `typescript`, `vite`, `onboarding`, `gamification`, `people-experience`, `hr-tech`, `serious-games`.
- **Website:** add a live demo URL only after deploying and testing it.

## 4. Before making it public

Complete `OWNERSHIP-AND-LICENSE.md`, add accurate team credits, verify third-party licenses and decide on a license with all rights holders. Do not treat a hidden supervisor route as a security feature.
