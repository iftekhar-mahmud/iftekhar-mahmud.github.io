# 🌐 Personal Portfolio Website

Welcome to my personal portfolio website — a static site built to showcase my academic background, research, projects, skills, and honors. It's plain HTML, CSS, and JavaScript with no build step, so it's easy to read and easy to edit.

## 🔗 Live Site

- 🌐 [GitHub Pages](https://iftekhar-mahmud.github.io/)
- 🌍 [rf.gd Hosting](https://iftekhar.rf.gd/)

## 📁 Repository

- 💻 [GitHub Repository](https://github.com/iftekhar-mahmud/iftekhar-mahmud.github.io)

## ✨ What's on the Site

| Section | Contents |
| --- | --- |
| **About** | Background, academic journey, personality/interests |
| **Work Experience** | Flight operations (NOVOAIR), data analysis (SEBPO), undergraduate research at UIU |
| **Research & Presentations** | Two IEEE papers with DOIs, recorded presentation videos |
| **Featured Projects** | Crop price prediction, E-Clinic, E-Wholesale, 2D platformer, 3D OpenGL animation |
| **Technical Skills** | Programming, data/ML, and tools |
| **Certifications** | Credly badges and Coursera specializations |
| **Honors & Awards** | Full list of academic, competition, scholarship, and art awards |
| **Articles** | Medium writing |
| **Contact** | Email links and LinkedIn |

## 🛠️ Technologies

- **HTML5** — semantic page structure
- **CSS3** — custom styling, responsive layouts, CSS variables for the theme
- **JavaScript** — small amount of behavior (scroll-to-top, etc.)
- **Git & GitHub** — version control and GitHub Pages deployment

No frameworks, build tools, or dependencies — just static files.

## 📁 Project Structure

```
.
├── index.html          # All page content
├── style.css           # Main styles
├── script.js           # Small JavaScript behaviors
├── mediaqueries.css    # Older breakpoint file (not currently linked)
├── assets/             # Images, logos, icons
├── LICENSE             # MIT License
└── readme.md           # You are here
```

To view locally, open `index.html` in a browser. For the closest match to the deployed site, serve the folder with any static server (e.g. `python -m http.server`).

## 📝 Editing

- Content lives in `index.html` — sections are clearly commented (About, Experience, Research, Projects, Skills, Certifications, Articles, Honors & Awards, Contact).
- Styling is in `style.css`; colors and fonts are defined as CSS variables near the top.
- Add images to `assets/` and reference them with a relative path, e.g. `./assets/my-photo.png`.

## 📄 License

This project is licensed under the MIT License — see [LICENSE](LICENSE).