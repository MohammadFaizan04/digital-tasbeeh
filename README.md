# Digital Tasbeeh — Next.js

A complete Next.js App Router version of the Digital Tasbeeh app. The UI and client-side behavior are preserved while browser-only persistence is hydrated safely after mount to avoid SSR/hydration issues.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Browser localStorage for persistence
- Web Audio API for optional sound feedback
- Vibration API for optional haptic feedback

## Features

- Digital Dhikr/Tasbeeh counter
- Target presets and custom targets
- Multiple built-in Dhikr options
- Add/delete custom Dhikr
- Session history
- Today's progress and streak statistics
- Light/dark theme
- Sound and haptic feedback
- Keyboard shortcuts
- Responsive mobile bottom navigation
- Local persistence with no backend required

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Production

```bash
npm run build
npm start
```

## Project structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
src/
  App.tsx
  components/
  data/
  utils/
  types.ts
```

No Vite entry point or Vite configuration is required. This project uses the Next.js App Router.
