# Pushing this portfolio to GitHub with VS Code

This folder is the complete website source. It has **no** `node_modules`, build
output, or Git history — you create a fresh repository in a few steps below.

## 0. One-time setup (skip if already done)
- Install **VS Code**, **Git**, and **Bun** (Node.js also works).
- Tell Git who you are:
  ```sh
  git config --global user.name  "Your Name"
  git config --global user.email "you@example.com"
  ```

## 1. Open the project in VS Code
1. Unzip the downloaded file.
2. In VS Code: **File → Open Folder**, then pick the unzipped folder.

## 2. Install dependencies and run it (optional, recommended)
Open the integrated terminal: **Terminal → New Terminal** (or press `` Ctrl+` ``).
```sh
bun install
bun run dev
```
No Bun? Use `npm install` then `npm run dev`.
Open the printed `http://localhost:8080` to see your site.

## 3. Turn the folder into a Git repository
Still in the terminal:
```sh
git init
git add .
git commit -m "Initial commit: portfolio site"
git branch -M main
```

## 4. Create an empty repository on GitHub
1. Go to https://github.com/new
2. Type a repository name (e.g. `lakshmikanth-portfolio`).
3. Choose **Private** or **Public**.
4. **Do NOT** tick "Add a README", ".gitignore", or a license — this folder already has files.
5. Click **Create repository**.

## 5. Connect and push
**Method A — terminal (works everywhere):**
```sh
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
**Method B — VS Code button:** open the **Source Control** view
(`Ctrl+Shift+G` / `Cmd+Shift+G`) and click **Publish to GitHub**, choose
Public/Private, type the repo name, and confirm.

## Signing in to GitHub
GitHub does **not** accept your account password for Git.
- The first push usually opens a browser sign-in — approve it.
- If it asks for a password, create a **Personal Access Token** at
  https://github.com/settings/tokens and paste that instead.

## After the first push
For every later change:
```sh
git add .
git commit -m "describe the change"
git push
```

## Notes
- `.gitignore` already keeps `node_modules` and build output out of the repo — never commit those.
- Your text, skills, projects and contact links all live in `src/content/portfolio.ts`.
