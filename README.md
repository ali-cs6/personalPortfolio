# Barkat Ali · Portfolio

A static portfolio with project case studies, academic milestones, a certificate gallery and a print layout for saving a one-page CV. Public profiles are on [GitHub](https://github.com/ali-cs6) and [LinkedIn](https://www.linkedin.com/in/alicode6).

## Local development

Use Node.js 22.12 or newer and run `npm ci`, then `npm run dev`. Vite prints the local URL.

- `npm run lint` checks the source.
- `npm test` builds the production page, checks navigation, assets, featured repositories and contact field names, and enforces a 5 kB compressed initial JavaScript budget.
- `npm run test:browser` uses installed Google Chrome through Playwright Core. It checks all images and the local font at both the domain root and `/personalPortfolio/`, then tests responsive layouts, keyboard navigation, accessibility with axe, JavaScript-disabled browsing and form behavior. EmailJS requests are intercepted. Set `CAPTURE=1` to save screenshots and an A4 PDF to `/tmp`.
- `npm run build` creates `dist/` with relative asset paths for a domain root or a repository subdirectory. Use `npm run preview` to inspect the build.

## Deployment

Install dependencies with `npm ci`, build with `npm run build`, and publish the contents of `dist/`. The repository root contains the source template. For GitHub Pages, use a build workflow that publishes `dist/` as its Pages artifact. Keep the trailing slash on the site URL when hosting in a subdirectory.

Vite copies the contents of `public/` directly into `dist/`. Commit `public/` with the source code. The browser loads the portrait from `./barkat.webp`, the logo from `./mark.svg` and the certificates from `./certificates/`, relative to the deployed page. Gallery thumbnails load as needed. Opening a certificate fetches its larger WebP image. The project illustrations are inline SVG and CSS.

## How it works

At widths of 1024 px and above, six full-height sections share the page scroll. A ResizeObserver lets taller panels finish scrolling before they pin. Smaller screens and reduced-motion settings use normal document flow. The browser suite checks overlap, expansion and reverse keyboard navigation.

Vite renders the React components to HTML on the development server and at build time. The production browser only runs `src/main.js` for panel sizing, keyboard focus, form handling, printing and the certificate viewer. Navigation, case studies and the certificate links work without JavaScript. Styles and the local font are bundled from `src/index.css`.

Edit the introduction in `src/App.jsx`, the timeline and skills in `src/components/Background.jsx`, achievements in `src/components/Achievements.jsx` and the project list in `src/components/projectsSection/AllProjects.jsx`. Contact information also appears in the print styles.

The form loads EmailJS on submission. Its public browser key and service and template IDs are in `src/main.js`. Keep private keys out of the client. Submitting the form manually contacts the configured service.

The gallery uses WebP images in `public/certificates/`. To publish the signed Zero to Founder certificate, replace both `zero-to-founder.webp` and `zero-to-founder-small.webp`, update the unsigned caption in `Achievements.jsx` and adjust the draft check in the tests.
