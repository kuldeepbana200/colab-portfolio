# FORM / STUDIO — Website

A responsive React + Vite website for a small independent web design and development studio. The enquiry form uses Web3Forms for delivery.

The visual direction is an original industrial-editorial studio identity: numbered navigation, a restrained grid system, light/dark themes, a motion-led geometric F mark, and project-led storytelling. The team section introduces the two founders, Kuldeep Singh Rajput and Debajyoti Chatterjee. It does not reuse RNR's personal branding, copy, project content or source components. Xilancer informed the business-oriented information architecture (studio, services, process and enquiries).

## Run locally (Windows PowerShell)

1. Install Node.js 20 or later.
2. Extract the project and open this folder in VS Code.
3. Run:

```powershell
npm.cmd install
npm.cmd run dev
```

4. Open the localhost URL printed by Vite (usually `http://localhost:5173`).

## Before publishing

1. **Choose the final studio name.** `FORM / STUDIO` is provisional. Update `src/siteConfig.js`, then review `index.html` metadata.
2. **Review the LinkedIn URLs.** Both team members’ supplied public profile links are already connected in `src/siteConfig.js`.
3. **Review the selected projects.** The initial portfolio entries are curated from the two supplied GitHub profiles. Each entry includes a project description, technology tags, attribution, and a live or source link where available. Keep only work the team has permission to display.
4. **Project screenshots.** Project screenshots are bundled as optimized static assets at the repository root and imported by `src/data/projects.js`. Keep the founder portraits and approved project imagery intact.
5. **Configure enquiry delivery.** Create a Web3Forms form and set its access key as `VITE_WEB3FORMS_ACCESS_KEY` in your local `.env` file and in Netlify's environment variables. Web3Forms supports using this access key in frontend code. See [CONTACT_SETUP.md](./CONTACT_SETUP.md) for setup steps.
6. **Confirm the claims.** Do not add client logos, testimonials, results, statistics or services unless they are accurate and the team can substantiate and deliver them.
7. **Check delivery terms.** Agree who handles client communication, revisions, payments, hosting, domain ownership and maintenance before accepting paid work.

## Production build and deployment

```powershell
npm run build
npm run preview
```

The production output is generated in `dist/`. Deploy to Netlify using the included `netlify.toml` configuration (`npm run build`, publish directory `dist`) and set `VITE_WEB3FORMS_ACCESS_KEY` in the site's environment variables before building. Netlify assigns a free `netlify.app` address; no custom domain is required. Do not set or publish a production URL before one has been assigned.

## Project structure

- `src/App.jsx` — page sections and scroll reveal
- `src/components/layout/Header.jsx` — section navigation, theme switcher and mobile menu
- `src/components/sections/Contact.jsx` — accessible enquiry form and client-side validation
- `src/styles.css` — responsive visual system and theme tokens
- `src/siteConfig.js` — brand name and founder profiles
- `src/data/projects.js` — portfolio content
- `.env.example` — local Web3Forms access-key placeholder
