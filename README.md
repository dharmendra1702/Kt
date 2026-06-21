# T Keerthana — Portfolio (SIGNAL/PCB Edition)

A full rebuild of the original static portfolio as a React + Vite single-page
app, themed around a circuit-board / PCB visual identity (a nod to an
Electronics & Communication Engineering background applied to software).

## Stack

- **React 18 + Vite** — app shell & build tooling
- **Tailwind CSS** — styling, design tokens in `tailwind.config.js`
- **Framer Motion** — page-load boot sequence, scroll reveals, 3D tilt cards
- **lucide-react / react-icons** — icons
- Custom **canvas** components (no extra deps) for the animated circuit-trace
  background and the cursor "solder trail"

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production

```bash
npm run build       # outputs to dist/
npm run preview     # serve the production build locally
```

## Deploy

The `dist/` folder is a static build — drag-and-drop it onto Netlify, or for
Vercel:

```bash
npm i -g vercel
vercel
```

(No environment variables or backend needed — it's fully static.)

## Editing content

Everything text-based — name, roles, education, skills, projects, contact
links — lives in **`src/data/content.js`**. Edit that one file to update the
site; no need to touch components for routine content changes.

To swap project/profile images, replace the files in
`src/assets/images/` (keep the same filenames, or update the `import`s in
`Hero.jsx` / `About.jsx` / `Projects.jsx`).

## Structure

```
src/
  components/
    CircuitBackground.jsx  — animated canvas circuit-trace background
    CursorTrail.jsx         — canvas "solder trail" that follows the pointer
    TiltCard.jsx             — reusable 3D-tilt card wrapper (Framer Motion)
    Loader.jsx                — boot-sequence intro screen
    Navbar.jsx, Hero.jsx, About.jsx, Education.jsx, Skills.jsx,
    Projects.jsx, Contact.jsx, Footer.jsx, Reveal.jsx
  data/content.js           — all site copy & data
  assets/images/             — optimized images
```

## Accessibility / perf notes

- Respects `prefers-reduced-motion` (boot sequence, circuit animation,
  cursor trail all disable or simplify)
- Cursor trail & heavy hover effects are desktop-only (`pointer: fine`)
- Keyboard focus states are visible on all interactive elements
- Images were compressed (~4.5MB → ~440KB total) for fast load
