# Aar Raisatunnesa Hridika — Personal Portfolio Website

A modern, dark glassmorphic, zero-dependency portfolio website built for **Aar Raisatunnesa Hridika** (B.Sc. in Internet of Things & Robotics Engineering — 4th Year, Term 2, University of Frontier Technology, Bangladesh).

Inspired by clean data-driven GitHub Pages portfolios: update everything from **`js/data.js`** without touching HTML or CSS.

## Features
- **Dark Cyber Glassmorphic UI** with cyan/emerald accents and smooth animations
- **100% Data-Driven (`js/data.js`)** — easily add projects, skills, publications, awards, clubs, and contact links over time
- **Interactive Project Showcase** — live search, category filter pills, and detail popup modal
- **Research & Publications** — IEEE & journal cards with one-click **Copy BibTeX** and toast notifications
- **Placeholder Slots Ready** — marked clearly so you can add more items gradually
- **Static & GitHub Pages Ready** — zero build step required

## Structure
```text
portfolio/
├── index.html          # Main semantic HTML layout
├── css/
│   ├── style.css       # Glassmorphic dark theme & responsive layout
│   └── animations.css  # Subtle glow, float & fade animations
├── js/
│   ├── data.js         # Edit ALL your content here
│   └── main.js         # Dynamic renderer, filters, modal & BibTeX copy
├── assets/
│   ├── img/            # Place your profile photo here as avatar.png
│   └── docs/           # Place your CV here as Hridika_CV.pdf
└── README.md
```

## Run Locally
Double-click `index.html`, or run:
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Publish on GitHub Pages
1. Create a public repo named `<your-github-username>.github.io`
2. Push the contents of `portfolio/` to its `main` branch
3. Enable **Settings → Pages → Deploy from `main` branch / `(root)`**
