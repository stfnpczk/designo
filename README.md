# Frontend Mentor - Designo Agency Website Solution

This is a solution to the [Designo agency website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/designo-multipage-website-G48K6rfUT). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

A seven-page marketing site for a fictional design agency (home, three design category pages, about, locations and contact), built with Next.js and matched to the Figma design at mobile, tablet and desktop sizes. Every page is prerendered, each device downloads only the images it shows, and the contact form works with or without JavaScript.

### The challenge

The brief asks for responsive layouts, hover states on all interactive elements, and contact form validation (empty fields and invalid email).

- **Layouts** follow the Figma frames at 375, 768 and 1440px, with fluid spacing in between
- **Contact form** validates in the browser and again in a Server Action, links each error to its field and moves focus to the first one. Nothing is sent or stored
- **Category pages** come from one dynamic route fed by `data/`, and unknown slugs return a real 404
- **Tests** cover validation (unit), navigation, the mobile menu, the form with and without JavaScript, and axe checks on every page. CI runs them on each push

The bonus (interactive maps) is not included; the Locations page uses the static map images.

### Screenshot

![Screenshot of my Designo agency website solution](./screenshot-designo.png)

### Links

- Solution URL: https://www.frontendmentor.io/solutions/designo-multi-page-website-UW9RomZgvT
- Live Site URL: https://designo-gules.vercel.app/

## My process

### Built with

- Mobile-first workflow, semantic HTML, accessible landmarks
- [Next.js 16](https://nextjs.org/) - App Router, Cache Components, Server Actions
- [React 19](https://react.dev/) - `useActionState` for the contact form
- [TypeScript](https://www.typescriptlang.org/) - strict mode
- [Tailwind CSS v4](https://tailwindcss.com/) - Figma design tokens in `@theme`
- [Playwright](https://playwright.dev/) and [axe](https://github.com/dequelabs/axe-core) - end-to-end and accessibility tests, `node --test` for unit tests

### Running it locally

Requires Node.js 22.18+ and pnpm.

```bash
pnpm install
pnpm dev                               # http://localhost:3000
pnpm test                              # unit tests
pnpm exec playwright install chromium  # once, before the first e2e run
pnpm test:e2e                          # builds the site and runs Playwright
```

Also available: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm format`.

### What I learned

**Art-directed images.** Many sections use a different photo per breakpoint, not just a resized one. `ResponsiveImage` builds a `<picture>` from `next/image`'s `getImageProps`, so each device downloads only its own file. Debugging lesson: a `<source>` doesn't inherit `sizes` from the `<img>` and falls back to `100vw`, so phones fetched oversized files until I repeated `sizes` on every `<source>`.

**Progressive enhancement.** The contact form posts to a Server Action, and the same validation module runs in both places. The e2e tests submit it with JavaScript turned off to keep that honest.

**Challenge: a real 404 for unknown categories.** With Cache Components, `/not-a-category` streamed a 200 before `notFound()` ran. Setting `ensureStatic = "navigation"` on the route makes it render fully before responding, so the status can still become 404.

**Tradeoff: design colours over contrast.** I kept the Figma colours even where they fail WCAG AA (white on peach), so the axe tests skip only the colour-contrast rule. Focus rings were chosen to meet 3:1 on every background.

### Continued development

- Interactive maps on the Locations page (the bonus)
- Send contact form messages somewhere, with spam protection

## Author

- Frontend Mentor - [@stfnpczk](https://www.frontendmentor.io/profile/stfnpczk)
- GitHub - [@stfnpczk](https://github.com/stfnpczk)
