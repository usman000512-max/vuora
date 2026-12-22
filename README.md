# VUORA website

A complete Next.js website: 27 pages, prepared in advance as plain files so they open quickly on any host.

## See it on your computer

1. Install Node.js 22 or newer from https://nodejs.org
2. Open a terminal in this folder and run `npm install`, then `npm run dev`
3. Open http://localhost:3000

## Put it online

The finished site is the `out` folder. It is already built, so you can upload it straight away.

**Netlify, simplest:** log in, open *Add new project*, choose *Deploy manually* and drag the `out` folder in.
**From GitHub:** choose *Import an existing project* and pick this repository. `netlify.toml` holds the settings, and every push to `main` goes live by itself.
**After any change:** run `npm run build` and upload the new `out` folder.

Then:

1. In Netlify, open **Forms** and switch on **form detection**. Deploy once more.
2. Under form notifications, add an email notification to `info@vuora.in`.
3. Send yourself a test message from the live site. Do this before you tell anyone about it.
4. Connect the domain `vuora.in`.
5. Add the site in Google Search Console and submit `https://vuora.in/sitemap.xml`.

Using another host? Change `formEndpoint` in `lib/site.ts` to the address your form service gives you.

## Where things are

| To change | Open |
| --- | --- |
| Email, phone, web address, social links, new-tab setting | `lib/site.ts` |
| Services | `lib/services.ts` |
| Projects | `lib/projects.ts` |
| Articles | `lib/insights.ts` |
| Colours, type, layout | `app/globals.css` |
| Pictures | `images-src/`, then `npm run images` |

### Pages in a new tab

`openPagesInNewTab` in `lib/site.ts` is `true`. Change it to `false` and pages open in the same tab, with instant page changes.

### Add a project

Put its pictures in `images-src` (the complete page goes in as `your-project-full.webp`, for the scrolling frame on the Work page), copy a block in `lib/projects.ts`, change the text and run `npm run build`. The page, sitemap entry and links are made for you.

## Fonts

Mona Sans, SIL Open Font License 1.1.

## Motion
- `components/Motion.tsx` holds the GSAP movement: headline reveals, rows rising, pictures opening, parallax, buttons that lean to the pointer. Timings are the `duration` values.
- The page curtain is in `app/template.tsx`, styled under "Motion" in `app/globals.css`.
- Visitors who switch on "reduce motion" in their device settings get a still site.
