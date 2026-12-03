# Ashithosh Chintala — Portfolio

React, TypeScript, Vite, Tailwind CSS, and Lucide React. The updated site preserves the existing dark navy/cyan identity with refined layouts, project illustrations, and resume-aligned content.

## Run locally

```sh
npm ci
npm run dev
```

## Validate and build

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

Production assets are emitted to `dist/`.

## Content and assets

- `src/data/portfolio.ts` is the shared source for resume facts and destinations.
- `src/index.css` defines the dark palette, typography, responsive layouts, and reduced-motion behavior.
- `public/Ashithosh-Chintala-Resume.pdf` is a byte-identical copy of the supplied updated resume.
- `public/favicon.svg` and `public/social-preview.png` replace starter branding.
- Contact uses native email/telephone links and clipboard copying, with honest failure feedback. No message delivery service is configured.
- Unsupported certification claims are omitted. The original alternative files remain in `Added.zip`.

## Verification

Build, TypeScript, and lint checks passed. Browser review covered widths of 360, 390, 768, 1024, and 1440 pixels; section targets; menu Escape/focus behavior; project disclosures; clipboard success/failure; local assets; PDF responses; and resume content consistency. Additional checks verified that the hero does not hide clipped content. Screenshots and the browser results are in `docs/verification/`.

External project and DOI destinations match the supplied resume; their remote availability was not independently validated. On deployment, configure absolute social-image and canonical URLs for the final domain. No deployment was performed.
