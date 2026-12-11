# Umer Ahmed: portfolio

A one-page portfolio built with Vite + React, styled after an editorial
"pile of ideas" layout: a 3D card ribbon hero, an index deck with a live
category filter, a curved project ribbon with a WhatsApp prompt bar, a dark
card tunnel, a blue Selected work grid with preview modal, a phone section
and a contact form. All 3D is CSS transforms driven by one rAF loop; Lenis
handles smooth scroll.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

Deploys to Vercel as a static Vite site (output folder `dist`).

## Editing content

Everything lives in **`src/content.js`**. Add a project to `work` and it
appears in every section (ribbon, index deck, tunnel, grid, phone rows).
Each project needs an image at `public/img/work/<id>.jpg` (16:10, ~960×600).
Projects with a `url` get a "Visit live" button; projects with a `video`
play it in the modal.

`status` drives the label in the modal: Live · Open · In build · Concept · Done.
Each project is a short case study (`problem`, `did`, `result`). Order in the
array is order on the site; the first five are marked `featured`.

Every project has a shareable link: `https://umer-ahmed.vercel.app/#project/<id>`.

## Contact form

The form posts to FormSubmit (`contact.formEndpoint`), which forwards each brief
to Gmail. The first submission sends an "Activate form" email to that inbox:
click it once and every later message arrives normally.

## Structure

```
src/content.js          all copy + the project index
src/hooks/ticker.js     shared rAF loop, pinned-section progress helpers
src/hooks/lenis.js      smooth scroll + anchor links
src/components/         Nav, Modal
src/sections/           Hero, Pile, Brief, Speed, Work, Pocket, Contact
```

Motion respects `prefers-reduced-motion`.
