# Wenglei Wu

[www.wuwenglei.com](https://www.wuwenglei.com) uses an adaptation of [al-folio v1.2](https://github.com/alshedivat/al-folio/tree/v1.2) in the existing Next.js app. The about page lives at `/` and the full gallery at `/projects`.

## Development

Run `npm ci` and `npm run dev`, then visit [localhost:3000](http://localhost:3000).
Run `npm run lint` and `npm run build` to check changes. Use `npm start` to serve the production build locally.

The contact form posts JSON to `/api/send`. The route reads `MessageAPIKey` on the server. The rest of the site builds without credentials. Mock the response when testing the form to avoid sending a real message.

## Content

- `src/app/page.js` puts the profile, publication, selected projects and personal interests on the homepage.
- `src/app/components/Profile.jsx` contains the introduction. Edit the profile links in `Navigation.jsx`.
- `Publication.jsx` pairs the paper and resources with the resampling web app's original plot.
- `ProjectsSection.jsx` supplies both the homepage previews and the full gallery. The first two entries appear on the homepage. Keep each project's ID stable for incoming links. Images in `public/images/projects` open at full resolution through `ProjectFigure.jsx`.
- `Motion.jsx` shows mean wrist errors at first contact for the course project. The comparison uses three training runs per model and 136 recordings of a held-out participant.
- `public/Wenglei-Wu-CV.pdf` is the public CV. Its contact link points to `#contact`.

## Theme and attribution

The Next.js components adapt the about, default, page and bibliography layouts and the header, footer and project includes from [al_folio_core 1.0.15](https://github.com/al-org-dev/al-folio-core/tree/fa58be03acad50a4a1ec566dc88280e73ab75d18). This keeps the existing Amplify build and server-side contact route.

- `src/app/al-folio` contains eight original Sass modules and the [MIT license](src/app/al-folio/LICENSE). The local `_base.scss` adapts the relevant rules from upstream `assets/tailwind/app.css` with the utility declarations expanded.
- `src/app/theme.scss` sets the theme colors and loads the modules. Site-specific styles live in `src/app/globals.css`.
- Roboto is served locally from Fontsource under the [SIL Open Font License](public/Roboto-LICENSE.txt).

The original [portfolio template](https://github.com/judygab/nextjs-portfolio) by Judy Gab is distributed under the [MIT License](LICENSE).
