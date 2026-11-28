# My Portfolio

A fast, dependency-free personal website (plain HTML, CSS and JavaScript) built for GitHub Pages.

## Make it yours
Open `script.js` and edit the `SITE` block at the top: name, roles, about text, skills, projects, timeline, email and social links. The whole site rebuilds itself from that. Also change the `<title>` and description in `index.html`.

Optional: put a `resume.pdf` in the repo and set `resume: "resume.pdf"` in `SITE`.

## Preview locally
Double-click `index.html`, or run `python -m http.server` in this folder and open http://localhost:8000.

## Publish on GitHub Pages
1. Create a **public** repo named `YOURUSERNAME.github.io` (this gives you the cleanest URL), or any repo name if you don't mind `/repo-name` in the URL.
2. Upload `index.html`, `style.css`, `script.js` and `README.md`, or from this folder run:
   ```
   git init
   git add .
   git commit -m "Launch portfolio"
   git branch -M main
   git remote add origin https://github.com/YOURUSERNAME/YOURUSERNAME.github.io.git
   git push -u origin main
   ```
3. In the repo go to **Settings → Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then Save.
4. After about a minute your site is live at `https://YOURUSERNAME.github.io`.

## Features
Interactive particle network background, typing hero, terminal-style about card, filterable project cards with tilt and spotlight, scroll progress, light/dark theme, a Ctrl/Cmd+K command menu, and full reduced-motion and keyboard support.
