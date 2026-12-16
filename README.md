# Kolors Luxe — Option 4 React redesign

Complete editable React/Vite homepage project. The supplied `Kolors-Luxe-Option-4.pdf` is the visual reference; `kolors_new-main(2).zip` is the content and functionality baseline. The new editorial design uses deep teal, warm ivory, sage, serif headings, clean rectangular photography and ruled separators. It is an adaptation, not a pixel-for-pixel reproduction: the original homepage has considerably more content than the three-page design concept.

## Run locally

Use Node.js 20+ (22 recommended). Extract the ZIP, open the `kolors-luxe-option-4` folder in VS Code, and run:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173). For a static deployment:

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` folder. For Vercel select Vite, `npm run build`, output directory `dist`.

## Source structure

- `src/App.jsx`: original homepage section sequence.
- `src/components/`: separate React components for navigation, hero, clinical care, treatments, visit packages, journey, patient stories, FAQs, consultation and footer, and WhatsApp.
- `src/styles.css`: shared responsive design, typography and colour tokens.
- `src/data.js`: original ten journey steps and four visit options.
- `src/data/homeFaqs.jsx`: all 151 original questions and answers in four categories; unchanged.
- `public/assets/`: original source assets plus three clean crops from the design reference, named `option4-hero.webp`, `option4-clinician.webp`, and `option4-logo.png`. The original animated logo is retained as an asset, while the new design displays the reference's static mark.

## Implementation notes

- Original section content, treatment precautions, visit duration tabs, ten journey stages, four YouTube video IDs, FAQ categories, contact details and social links are retained. The navigation follows the reference grouping and links to actual homepage sections; a treatment shortcut strip was added.
- The previous pinned GSAP treatment/journey layouts have been replaced by normal document flow, numbered interactive steps and responsive editorial cards. Original GSAP dependencies remain in the lockfile for compatibility but are not used by the active components.
- The six-field consultation form is a client-side WhatsApp handoff, not a CRM or server-side form. The user reviews and sends the prefilled message in WhatsApp. No lead is saved or submitted to a server by this site. Connect the approved CRM endpoint and privacy notice before using an automated lead form.
- The source ZIP is a homepage project, not the full set of inner pages. Existing external treatment/travel links are preserved; verify their live destinations and the booking anchor before publication.
- Reference photos are illustrative mockup crops, not verified clinician or patient photographs. Replace them with approved photography and logo artwork before publishing if needed. No PDF screenshot is used as a complete webpage background; the text and controls are real editable HTML/React.
- Four embedded YouTube videos and external links require internet access; verify embed permissions and testimonial rights before launch.

## Verification performed

- All 15 JS/JSX files passed a TypeScript JSX syntax/transpilation check.
- Static markup generated from the new component tree contained all eight main content sections. Static Chromium layout snapshots at 390, 768 and 1440 pixels showed no horizontal page overflow.
- Full Vite build and interactive React runtime verification were blocked by npm registry DNS resolution (`EAI_AGAIN`) in the development environment. The original package manifest and lockfile are included. Run `npm ci`, `npm run build`, and test tabs, video playback, form submission and mobile navigation on your own machine before deployment.
- `node_modules/` and generated `dist/` are intentionally excluded.

## Final responsive typography

`src/typography.css` is imported last by `src/main.jsx`. It centralises heading, body, label, CTA and FAQ font sizes in `--kl-*` variables. Georgia is retained for display headings; Arial is used for body copy and the smaller FAQ question labels. FAQ answers are 15px at the default root font size; questions are 16–19px depending on viewport. The styles retain the compact variants for GSAP galleries and do not change component logic or content. To customise typography, edit the variables at the top of `src/typography.css` (and its responsive overrides). No font downloads or new npm dependencies are needed.

Validation: CSS parsing and static Chromium layout checks for the navbar, hero, wellness carousel and FAQ at 320, 390, 768, 1024, 1201, 1366 and 1920px passed. React/GSAP runtime and production build have not been verified in this environment because npm dependencies are not cached. Run `npm ci` and `npm run build` locally and check scroll pinning at your target viewport sizes.
