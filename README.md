# K Charan, Video Editor Portfolio

Portfolio site for **Kurni Charan Kumar**, a short-form video editor who cuts Instagram Reels, YouTube Shorts, brand ads and motion graphics.

Live site: https://charan-portfolio-delta-pearl.vercel.app

![Home page](./public/screenshot.png)

## Pages

- **Home**: intro, the kinds of work Charan takes on, two sliding rows of recent edits, and contact details.
- **Work**: all edits in a grid, with filters (Reels, Shorts, Ads, Motion). Click a video to watch it full screen with sound.
- **About**: who Charan is, what he focuses on, and the software he uses.
- **Contact**: a short message box that opens a WhatsApp chat with Charan.

## Built with

- Next.js 14 (App Router)
- Framer Motion, GSAP and Lenis for motion and smooth scrolling
- Tailwind CSS and styled-components
- Deployed on Vercel

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Updating the content

| What | Where |
| --- | --- |
| Videos | `public/videos/` and the lists in `app/_data/project-options.js` and `app/(in-progress)/work/page.jsx` |
| Category thumbnails | `public/images/` and `app/_data/thumbnail-options.js` |
| Social links | `app/_data/social-medias.js` (a link with an empty `href` is hidden) |
| Page titles, description and preview image | `app/_config/metadata.config.js` |
| About page text and numbers | `app/(in-progress)/about/page.jsx` |

## Credits

The layout started from the open source
[Dennis Snellenberg portfolio](https://github.com/AliBagheri2079/dennis-snellenberg-portfolio)
template by Ali Bagheri, and has since been reworked for Charan's video work.
