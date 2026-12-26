# DOSE

**A calm, game-inspired desktop companion for breaking large goals into small, startable steps.**

DOSE is a desktop productivity application built with Electron, React, Vite, and Tailwind CSS v4. It is designed for people who struggle with task initiation—when a project feels too big to start, decisions feel exhausting, or a blank to-do list creates friction. Instead of presenting dense lists and deadlines all at once, DOSE pairs a focused launcher with single-task carousels, small starter prompts, and a five-minute timer.

---

## Contents

- [Application Preview](#application-preview)
- [A Tour of DOSE](#a-tour-of-dose)
- [Why DOSE?](#why-dose)
- [What Works Today](#what-works-today)
- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [Roadmap](#roadmap)
- [Development](#development)
- [License and Credits](#license-and-credits)

---

## Application Preview

> **Note:** No screenshots are currently stored in the repository. Once captured, place PNG screenshots under `docs/screenshots/` and link them below.

| View | Purpose | Planned Asset |
| :--- | :--- | :--- |
| **Home Launcher** | Three-tile channel hub (`Progress`, `Daily Challenges`, `Projects`) and bottom XP bar | `docs/screenshots/home.png` |
| **Daily Challenges** | Single-card carousel with blurred side previews, dropdown filters, and daily dice roll | `docs/screenshots/daily-challenges.png` |
| **My Projects & Five-Minute Mode** | Project breakdown, `"I don't know where to start"` highlighter, and 5-minute countdown modal | `docs/screenshots/projects-and-timer.png` |

---

## A Tour of DOSE

### 1. Home Launcher

DOSE opens to a distraction-free launcher (`src/pages/Home.jsx`) with three primary channels—**Progress**, **Daily Challenges**, and **Projects**—a top-right **Settings** button, and a floating oval **XP bar** at the bottom.

Experience points are derived directly from completed work (`50 XP` per completed challenge, `25 XP` per completed project task, and `2 XP` per minute spent), leveling up every `100 XP`.

### 2. Daily Challenges Carousel

To avoid presenting a wall of choices, **Daily Challenges** (`src/pages/DailyChallenges.jsx`) displays **one challenge card at a time** in the center of the screen, with blurred previews of the previous and next challenges peeking from the left and right edges.

- **Navigation:** Step through challenges using the Left/Right circular buttons or the `←` and `→` keyboard keys.
- **Filtering:** Narrow the deck by **Category** (8 categories) and **Difficulty** (`Easy`, `Medium`, `Stretch`) using side-by-side dropdowns.
- **Completion:** Marking a challenge complete removes it from the active carousel immediately while keeping it counted toward your XP and Progress totals.
- **Once-a-Day Dice Roll:** A centered **Roll today's tasks** button below the card swaps all incomplete challenges with a fresh set drawn from a 32-challenge pool (`INITIAL_CHALLENGES` + `BONUS_CHALLENGES`) and starts a live `HH:MM:SS` countdown until the next local midnight.

### 3. My Projects & Task Starter

**My Projects** (`src/pages/MyProjects.jsx`) organizes multi-step work into project cards showing category, priority, optional target date, and completion progress.

Opening a project reveals its task checklist alongside an **"I don't know where to start"** banner. Clicking it highlights a single open task so you do not have to decide what to pick first. You can create projects, edit project metadata, and add custom tasks with estimated durations and five-minute starter actions.

### 4. Five-Minute Mode

Every challenge and project task includes a **5-min** button that opens `FiveMinuteModal` (`src/components/FiveMinuteModal.jsx`). The modal hides the broader task list and shows only:

1. A single **"Just start here"** micro-action (for example, *"Open the file and read through a single function"*).
2. A `05:00` countdown timer with Start, Pause, Resume, Reset, and Exit controls (`Escape` closes the modal).

### 5. Floating Bottom Dock & Themes

All inner pages (`Daily Challenges`, `Progress`, `My Projects`, and `Settings`) use a centered, frosted-glass oval dock (`src/components/BottomDockNav.jsx`) with three buttons: quick links to the two adjacent main views on the left and right, and a highlighted **Home** button in the center.

**Settings** (`src/pages/Settings.jsx`) switches between two pure ocean-to-ice cyan/blue themes defined in `src/index.css`: **Light** (*Day Glacier*) and **Dark** (*Night Abyss*).

---

## Why DOSE?

DOSE is built around common friction points that stall everyday work:

| Friction Point | How DOSE Addresses It |
| :--- | :--- |
| **Difficulty deciding what to work on** | Daily Challenges shows one card at a time instead of a full grid, and My Projects provides a one-click **"I don't know where to start"** task highlighter. |
| **Feeling overwhelmed by large projects** | Projects are broken down into small estimated tasks (`5`–`25` minutes) with a concrete starting step attached to each task. |
| **Struggling to turn intentions into action** | **Five-Minute Mode** strips away the rest of the UI and asks only for a five-minute start on a single micro-action. |
| **Maintaining momentum** | Completing tasks and challenges feeds directly into the Home screen's level and segmented XP bar, while the daily dice roll refreshes stale challenge lists once per day. |

> DOSE is a general-purpose productivity tool designed with low-friction workflows in mind. It is not a medical tool and does not diagnose, treat, or manage any medical condition.

---

## What Works Today

| Feature | Description | Status |
| :--- | :--- | :--- |
| **Home Launcher & XP Bar** | Three-channel hub (`Progress`, `Daily Challenges`, `Projects`) and derived level/XP progress bar | Implemented |
| **Daily Challenges Carousel** | Single-card viewer, blurred side previews, keyboard arrows, dropdown filters, and completion filtering | Implemented |
| **Once-a-Day Dice Roll** | Replaces incomplete challenges from a 32-item pool; cooldown until next local midnight persisted in `localStorage` | Implemented |
| **My Projects & Task CRUD** | Create/edit projects, add tasks, toggle task completion, and highlight a suggested starting task | Implemented |
| **Five-Minute Mode** | Focused modal with micro-action prompt, `05:00` timer, progress bar, and keyboard `Escape` exit | Implemented |
| **Light / Dark Theme** | Class-based `.dark` theme switching across the 10-color cyan/blue palette | Implemented |
| **Progress Overview** | Summary metrics reflect live session state; weekly chart and recent accomplishments use static mock data | Partial |
| **Settings Preferences** | Theme toggle works live; difficulty/duration/category defaults are stored in React state only; Windows startup and notification toggles are visual placeholders | Partial |
| **Data Persistence** | Only the daily dice roll cooldown (`dose_daily_roll_next_at`) persists in `localStorage`; projects, tasks, challenges, and settings reset on reload | Partial |
| **Desktop Packaging** | Electron window runs locally in dev and from `dist/`; no installer/packaging script is configured yet | Planned |

---

## Quick Start

### Prerequisites

- **Node.js** (LTS recommended, with `npm`)
- **Windows** (primary target platform; Electron window configuration also includes standard macOS lifecycle handlers, though only Windows desktop usage has been targeted so far)

### Installation and Running

```powershell
# Clone the repository
git clone https://github.com/AhmadBanaag/dose.git
cd dose

# Install dependencies
npm install

# Start Vite and launch the Electron desktop window
npm run dev
```

### Available Scripts

Verified against `package.json`:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite (`http://localhost:5173`), waits for the dev server via `wait-on`, and launches Electron (`electron .`) |
| `npm run build` | Builds the React + Tailwind frontend into `dist/` via Vite |
| `npm run start` | Launches Electron directly (`electron .`); expects `dist/index.html` when packaged |

> **PowerShell / IDE Terminal Note:** If your IDE terminal sets `ELECTRON_RUN_AS_NODE=1`, Electron will launch as plain Node instead of a desktop window. Clear it in the current PowerShell session before running `npm run dev`:
> ```powershell
> Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
> ```

---

## Architecture

DOSE uses a minimal Electron + React architecture with no backend server:

- **Electron Main Process (`electron/main.js`):** Creates an `1100×750` (`minWidth: 800`, `minHeight: 600`) `BrowserWindow` with `contextIsolation: true` and `nodeIntegration: false`. Loads `http://localhost:5173` during development (`!app.isPackaged`) and `dist/index.html` when packaged.
- **Electron Preload (`electron/preload.js`):** Uses `contextBridge.exposeInMainWorld` to expose `window.electronAPI.platform` safely to the renderer.
- **React Renderer (`src/App.jsx`):** Holds in-memory application state (`activePage`, `challenges`, `projects`, `settings`, modal states, and `nextRollAt`), computes derived XP and completion metrics, and renders the active page alongside `BottomDockNav` and the three modals.
- **Styling (`src/index.css` & `index.html`):** Uses Tailwind CSS v4 (`@tailwindcss/vite`) with CSS-first `@theme` tokens, `.dark` overrides, Merriweather typography via Google Fonts, scanline backdrop utilities, and directional carousel animations.
- **Data (`src/data/mockData.js` & `localStorage`):** Provides `INITIAL_CHALLENGES` (16), `BONUS_CHALLENGES` (16), `INITIAL_PROJECTS` (4), `WEEKLY_ACTIVITY`, `RECENT_ACCOMPLISHMENTS`, and `DEFAULT_SETTINGS`. Only the daily roll cooldown timestamp (`dose_daily_roll_next_at`) is written to `window.localStorage`.

### Project Structure

```text
dose/
├── electron/
│   ├── main.js                 # Electron BrowserWindow lifecycle and dev/dist loading
│   └── preload.js              # Safe contextBridge API (window.electronAPI.platform)
├── public/                     # Static public assets directory (currently empty)
├── src/
│   ├── assets/                 # Source assets directory (currently empty)
│   ├── components/
│   │   ├── AddTaskModal.jsx        # Modal for adding a task to a project
│   │   ├── BottomDockNav.jsx       # Floating 3-button oval navigation dock
│   │   ├── ChallengeCard.jsx       # Challenge card with Complete, Reroll, and 5-min actions
│   │   ├── CreateProjectModal.jsx  # Modal for creating or editing a project
│   │   ├── FiveMinuteModal.jsx     # Focused 5-minute starter timer modal
│   │   ├── Header.jsx              # Shared page header component
│   │   ├── Icons.jsx               # Inline SVG icon components
│   │   ├── ProgressCard.jsx        # Metric summary card
│   │   ├── ProjectCard.jsx         # Project overview card with progress bar
│   │   ├── Sidebar.jsx             # Legacy sidebar component (currently unused)
│   │   └── TaskCard.jsx            # Task row with completion toggle and 5-min mode
│   ├── data/
│   │   └── mockData.js             # Initial challenges, bonus pool, projects, and mock stats
│   ├── pages/
│   │   ├── DailyChallenges.jsx     # Single-card challenge carousel, filters, and daily dice roll
│   │   ├── Home.jsx                # Three-channel launcher and bottom oval XP bar
│   │   ├── MyProjects.jsx          # Project grid, project detail view, and task starter
│   │   ├── Progress.jsx            # Completion metrics, weekly chart, and accomplishments
│   │   └── Settings.jsx            # Theme switcher, preferences, and platform info
│   ├── services/               # Reserved for future data/IPC services (currently empty)
│   ├── utils/                  # Reserved for shared helpers (currently empty)
│   ├── App.jsx                 # Root state, navigation, dock wiring, and modals
│   ├── index.css               # Tailwind v4 setup, theme tokens, and custom UI utilities
│   └── main.jsx                # React 19 entry point
├── AGENTS.md                   # Repository workflow guidelines
├── index.html                  # HTML entry and Merriweather Google Fonts link
├── package.json                # Dependencies and npm scripts
└── vite.config.js              # Vite + React + Tailwind v4 config (base: './')
```

---

## Roadmap

### Implemented
- Three-channel Home launcher with derived Level/XP progress bar
- Floating frosted-glass bottom dock (`BottomDockNav`) across all inner pages
- Single-card Daily Challenges carousel with blurred edge previews, dropdown filters, and keyboard navigation
- Once-a-day Dice Roll with `localStorage` cooldown and live midnight countdown
- Project & task creation/editing, `"I don't know where to start"` highlighter, and Five-Minute Mode timer
- Light (*Day Glacier*) and Dark (*Night Abyss*) cyan/blue themes

### In Progress
- Extending the updated game/Wii-inspired UI polish across `My Projects`, `Progress`, `Settings`, and modals
- Adding real-time activity tracking to replace static mock data in `Progress`

### Planned
- Local persistence for projects, tasks, challenges, and settings (via `localStorage` or Electron IPC file storage)
- Wiring Settings preferences (default difficulty, duration, enabled categories) to challenge filtering
- Functional Windows startup integration and desktop notifications via Electron
- Packaging scripts (e.g., Windows installer build)

---

## Development

### Stack

- **Electron** `^45.8.2`
- **React** `^19.3.1` & **React DOM** `^19.3.1`
- **Vite** `^8.4.5` with `@vitejs/plugin-react` `^6.4.0`
- **Tailwind CSS** `^4.3.5` with `@tailwindcss/vite` `^4.3.5`

### Notes for Local Work

- **Vite Base Path:** `vite.config.js` sets `base: './'` so packaged Electron builds can resolve assets via `file://`, and binds the dev server strictly to port `5173`.
- **Tailwind CSS v4:** Theme tokens and `.dark` overrides are configured directly in `src/index.css` via `@theme` and `@custom-variant dark`—there is no `tailwind.config.js`.
- **Verification:** Run `npm run build` after source changes to verify the production Vite bundle compiles cleanly into `dist/`.

---

## License and Credits

- **License:** Declared as `ISC` in `package.json`. No separate `LICENSE` file is currently present in the repository root.
- **Author / Repository:** [AhmadBanaag/dose](https://github.com/AhmadBanaag/dose)
