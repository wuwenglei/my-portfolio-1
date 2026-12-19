# Wenglei Wu

[www.wuwenglei.com](https://www.wuwenglei.com) is my personal site. It runs on Next.js.

## Local development

Run `npm ci` and `npm run dev`, then visit [localhost:3000](http://localhost:3000).
Run `npm run lint` and `npm run build` to check changes. Use `npm start` to serve the production build locally.

The contact form posts JSON to `/api/send`. The route reads `MessageAPIKey` on the server. The rest of the site builds without credentials. Mock the response when testing the form to avoid sending a real message.

## Updating the site

The components live in `src/app/components`.

- `Profile.jsx` contains the bio and personal links. `ProjectNote.jsx` holds the two lab project descriptions that open from Selected research.
- `Motion.jsx` shows mean wrist errors at first contact. The comparison uses three training runs per model and 136 recordings of a held-out participant.
- `Publication.jsx` and `ProjectsSection.jsx` use the original project images in `public/images/projects`. The resampling plot comes from the web app. The other two images show low-light detection outputs and Capital Bikeshare trips. Each links to its original full-size file.
- `public/Wenglei-Wu-CV.pdf` is the public CV. Its contact link points to `#contact`.
- DM Sans and Newsreader are self-hosted Latin variable fonts from Fontsource. Their SIL Open Font Licenses are in `src/app/fonts`.

The original [portfolio template](https://github.com/judygab/nextjs-portfolio) by Judy Gab is distributed under the [MIT License](LICENSE).
