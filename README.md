# Personal Portfolio Website

A fast, zero-dependency personal portfolio built with plain HTML, CSS, and JavaScript. It works directly by opening `index.html` locally and can be published online completely free without buying a domain.

## Preview Locally

- Double-click `index.html`, **or**
- Run a local static server from this folder:
  ```powershell
  python -m http.server 8080
  ```
  Then open `http://localhost:8080`.

## Quick Customization Checklist

1. **Name, Title & Bio** — Update `Alex Rivera`, initials `AR`, and the intro copy in `index.html`.
2. **Email Address** — Replace `hello@example.com` in `index.html` (`data-email` attributes and display text) and `recipientEmail` in `script.js`.
3. **Projects & Experience** — Update the project cards (`data-category` can be `web`, `tools`, or `design`) and timeline entries in `index.html`.
4. **Social Links** — Replace `yourusername` links in `index.html` with your real GitHub, LinkedIn, and social profiles.

## Publish Online for Free (No Paid Domain Needed)

All of these options give you a free HTTPS URL:

1. **Netlify Drop (Easiest — no Git required)**
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop).
   - Drag and drop the `personal-portfolio` folder onto the page.
   - You'll immediately get a free live URL like `https://your-name.netlify.app` (you can rename the subdomain in Site Settings).

2. **GitHub Pages (`https://<username>.github.io`)**
   - Create a public GitHub repository named `<username>.github.io`.
   - Upload `index.html`, `styles.css`, and `script.js` to the `main` branch.
   - In **Settings → Pages**, set the source to `Deploy from a branch` (`main` / `/ (root)`).

3. **Cloudflare Pages (`https://<project>.pages.dev`)**
   - Push this folder to GitHub or upload directly in the Cloudflare dashboard under **Workers & Pages → Create → Pages**.

4. **Vercel (`https://<project>.vercel.app`)**
   - Import the GitHub repository in [vercel.com](https://vercel.com) with Framework Preset set to `Other` (no build command needed).
