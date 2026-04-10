# Flowboard — Your Infinite Flow Canvas

A premium infinite canvas productivity app that seamlessly blends freeform drawing, structured diagrams, sticky notes, tasks, and flow state tools. Built with React, TypeScript, and React Flow.

## Features

- **Infinite Zoomable Canvas** — Smooth pan/zoom with grid snapping and minimap
- **Smart Shapes & Connectors** — Rectangles, circles, diamonds, triangles, hexagons with auto-connecting edges
- **Sticky Notes** — 8 colors, rich text editing, pinning support
- **Task Cards** — Priority levels, checklists, due dates, tags, completion tracking
- **Text Blocks** — Free-form text with customizable size, weight, alignment
- **Templates** — Daily Planner, Mind Map, SWOT Analysis, Kanban, Brainstorm, Product Roadmap
- **Flow State Mode** — Pomodoro timer with ambient sound selection and focus/break phases
- **Dark/Light Theme** — Calming aesthetic with smooth transitions
- **Board Management** — Multiple boards with local persistence (localStorage)
- **Export/Import** — PNG image export and JSON board data import/export
- **Keyboard Shortcuts** — V (Select), H (Pan), S (Sticky), T (Task), R (Shape), X (Text), C (Connector)

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for fast development
- **React Flow** (@xyflow/react) for the infinite canvas engine
- **Zustand** for state management with localStorage persistence
- **Tailwind CSS v4** for styling
- **Radix UI** primitives for accessible components
- **Lucide React** for icons
- **html-to-image** for PNG export

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Android (Google Play)

The web app is wrapped with [Capacitor](https://capacitorjs.com/) so you can ship an **Android App Bundle (AAB)** to Google Play.

**Prerequisites:** [Android Studio](https://developer.android.com/studio) with Android SDK, JDK 17+, and a Play Console listing.

1. Sync web assets into the native project:

   ```bash
   npm run cap:sync
   ```

2. Open the Android project:

   ```bash
   npm run android:open
   ```

3. **Release signing (required for Play):** In Android Studio, use **Build → Generate Signed App Bundle**, or create a keystore and wire it in `android/app/build.gradle` under `signingConfigs` / `buildTypes.release`. Do not commit keystore files or passwords.

4. In Play Console, bump **`versionCode`** / **`versionName`** in `android/app/build.gradle` for each upload.

5. Upload the **AAB** from `android/app/release/` (or Gradle output) and complete store listing, content rating, and privacy (this app uses **local storage only** on device; no third‑party analytics are included in the open-source build).

For a quick device run after sync:

```bash
npm run android:run
```

## Subscription Model

- **Free tier**: 3 active boards, basic templates
- **Pro ($4.99/mo or $49/yr)**: Unlimited boards & exports, advanced AI, custom themes, cloud sync, 10GB storage
- **Lifetime**: $99 one-time unlock

## License

MIT
