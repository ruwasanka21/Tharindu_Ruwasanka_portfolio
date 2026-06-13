# Tharindu Ruwasanka Fernando Portfolio

Dynamic personal portfolio website for Tharindu Ruwasanka Fernando, a First Class BSc (Hons) Computer Science graduate and software developer.

## Features

- Data-driven project, skills, education, and profile sections
- Live GitHub repository refresh with saved fallback data
- Project filtering and project detail dialog
- Downloadable CV and final-year project report
- Responsive layout for desktop and mobile
- No build step required

## Run locally

Use any static server from this folder:

```powershell
python -m http.server 5500
```

Then open:

```text
http://127.0.0.1:5500
```

## Host on GitHub Pages

1. Push this folder to a GitHub repository.
2. Open the repository on GitHub.
3. Go to `Settings` > `Pages`.
4. Set `Source` to `Deploy from a branch`.
5. Choose the `main` branch and `/root`.
6. Save and wait for GitHub to publish the site.

## Edit content

Most portfolio content lives in `data.js`. Update that file when you want to change projects, skills, education, links, or profile text.

## Assets

- `assets/tharindu-avatar.png`
- `assets/Tharindu-Ruwasanka-CV.pdf`
- `assets/RoadGuard-AI-Final-Year-Project.pdf`
