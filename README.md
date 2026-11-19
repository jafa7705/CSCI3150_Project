# OPEN BY DEFAULT

A four-page, mobile-first educational website about universal design and web accessibility.

## Pages

- `index.html` — Home / introduction
- `why.html` — Why universal design matters
- `what.html` — Definition, seven universal design principles, and WCAG's POUR framework
- `how.html` — Practical HTML, CSS, interaction, responsive design, and testing guidance

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new GitHub repository for the project.
2. Upload the **contents** of this folder (the HTML files, `assets` folder, and README) to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under the build/deployment settings, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. Copy the URL shown in the Pages settings and submit that URL in Canvas and on the class landing-page list.

## Accessibility features included

- Separate pages with consistent navigation and clear page titles
- Semantic HTML landmarks, ordered headings, and a skip link
- Visible keyboard focus styles and native links/buttons
- Mobile-first responsive layout with flexible sizing
- High-contrast text and no information communicated by color alone
- Text size controls that persist across pages when browser storage is available
- Reduced-motion support and forced-colors support
- External resources open in a new tab with `rel="noopener noreferrer"`

## Important before submitting

This project has been structured and reviewed locally, but a local code review is not a formal accessibility certification. Before submission, test the deployed site with a keyboard, browser zoom, an automated checker such as WAVE or axe, and (ideally) a screen reader. Also have another person try the main tasks and report any confusing parts.
