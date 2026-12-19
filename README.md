# Wenglei Wu’s portfolio

[www.wuwenglei.com](https://www.wuwenglei.com) is a Next.js portfolio for robotics, computer vision and software projects.

## Local development

Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).
Use `npm run lint` and `npm run build` to check a change. Run `npm start` to preview the production build locally.

The contact form posts JSON to `/api/send`. The route reads `MessageAPIKey` on the server. The rest of the site builds without credentials. Mock the response when testing the form to avoid sending a real message.

## Updating content

- Edit the introduction, research, publication and project list in `src/app/components`. The work history and personal interests are in `Background.jsx`.
- Replace `public/Wenglei-Wu-CV.pdf` with a public copy to update the download.
- The handover and study illustrations are conceptual drawings. The three equal panels in `public/images/studies.webp` correspond to motion forecasting, manipulation safety and reconstruction, from left to right.
- DM Sans and Newsreader are self-hosted Latin variable fonts from Fontsource. Their SIL Open Font Licenses are in `src/app/fonts`.

The original [portfolio template](https://github.com/judygab/nextjs-portfolio) by Judy Gab is distributed under the [MIT License](LICENSE).
