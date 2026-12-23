# DOSE

*A little task. A little progress. Every day.*

DOSE turns overwhelming work into small, achievable steps. It runs as a Windows desktop app built with Electron, React, Vite, and Tailwind CSS v4.

## Current Features (Phases 1 & 2)

- **Home**: Displays Today's Challenge, a next-step suggestion ("I don't know where to start"), daily counters, and quick actions.
- **Daily Challenges**: Lists 16 sample challenges across 8 categories with category and difficulty filters, reroll, and completion toggles.
- **My Projects**: Breaks projects into small tasks with live progress bars, create/edit modals, task creation, and a suggested-task highlight.
- **Five-Minute Mode**: Opens a focused modal with a single starting action and a 5-minute countdown timer.
- **Progress**: Tracks completed challenges, tasks, and focused minutes alongside a weekly activity chart and recent accomplishments.
- **Settings**: Switches between light and dark themes, configures challenge preferences, and displays detected platform info from Electron's preload bridge.

Data lives in React state during Phase 2 and resets on reload.

## Run and Build

```powershell
npm install
npm run dev
```

`npm run dev` starts Vite on `http://localhost:5173`, waits for the server, and launches Electron.

To build the React frontend into `dist/`:

```powershell
npm run build
```

To run Electron directly:

```powershell
npm run start
```

> If your IDE terminal sets `ELECTRON_RUN_AS_NODE=1`, clear it before running `npm run dev`:
> ```powershell
> Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
> ```

## Structure

```text
dose/
├── electron/
│   ├── main.js      # Creates the desktop window and loads Vite or dist/
│   └── preload.js   # Exposes window.electronAPI.platform safely
├── src/
│   ├── components/  # Reusable cards, modals, sidebar, header, and icons
│   ├── data/        # mockData.js for sample challenges, projects, and activity
│   ├── pages/       # Home, DailyChallenges, MyProjects, Progress, Settings
│   ├── App.jsx      # Navigation shell, React state, and modal wiring
│   ├── main.jsx     # React entry point
│   └── index.css    # Tailwind CSS v4 setup and theme tokens
├── index.html
├── package.json
└── vite.config.js
```
