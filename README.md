# Maen Qawasmeh — AI Engineer Portfolio

A responsive, static personal portfolio with a Charcoal Dark theme, cinematic portrait, project filtering and mobile navigation. Built with plain HTML, CSS and JavaScript. No package installation, API keys or backend required.

## Run locally

1. Extract the ZIP and open the `AI-Engineer-Portfolio` folder in VS Code.
2. Open `index.html` in a browser, or right-click it and choose **Open with Live Server** (Ritwick Dey extension).
3. Alternatively run `python -m http.server 8000` from the project folder and visit `http://localhost:8000`.

## Files

- `index.html`: all website content, navigation and links.
- `css/style.css`: colors (CSS variables), layout, responsive breakpoints and transitions.
- `js/script.js`: mobile navigation, active navigation, project filters and footer year.
- `assets/images/profile.webp`: supplied original portrait.
- `assets/images/projects/`: original illustrative SVG diagrams, not project screenshots.
- `assets/documents/`: latest AI Engineer CV PDF available in the library (December 3, 2026).
- `netlify.toml`: static deployment settings.

## Customize

Edit the relevant section in `index.html`; add projects by copying an existing `.project` card and setting its `data-category`. Replace the illustrative SVGs with actual project screenshots if preferred. Edit the CSS variables in `css/style.css` to change the palette. Replace the CV PDF with a public-safe version before deploying (it currently contains contact details including a phone number). Certificate names are included; verification links and certificate PDF files have not been added. CIFAR-10 links to the repository list because its exact project URL was not established. Other project links are from the CV or previous supplied links; confirm they work before publication.

## Deploy

**Netlify:** upload the extracted project folder containing `index.html` using Netlify's manual deploy, or connect a Git repository. The publish directory is `.` and no build command is needed.

**GitHub Pages:** create a repository, upload the project files at its root, and enable Pages from the main branch / root in Settings → Pages. All asset paths are relative, so the site can run from a repository subpath.

Before publishing, review the CV and publicly visible contact details, project descriptions, links, and availability statement. The site has no tracking, form submission service, or third-party font dependencies. Contact uses email links and opens the visitor's mail client.

## Version 2
- Larger typography throughout, including navigation and social links.
- Top-aligned hero portrait to preserve the head; full-width desktop hero.
- Centered, larger project action buttons.
- Mobile navigation breakpoint: 960px.
