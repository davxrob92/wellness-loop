# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Wellness Loop is a modular wellness dashboard application that helps users maintain healthy habits during extended work sessions. The application is developed as separate source files and built into a single self-contained HTML file for distribution.

## Architecture

### Directory Structure

```
wellness-loop/
├── src/
│   ├── css/
│   │   ├── variables.css      # Design tokens (colors, spacing, etc.)
│   │   ├── base.css           # Resets, layout, typography, buttons
│   │   ├── components.css     # All component styles
│   │   └── animations.css     # Keyframe animations
│   │
│   ├── js/
│   │   ├── config/
│   │   │   ├── data.js        # QUOTES and STRETCHES arrays
│   │   │   ├── profiles.js    # PROFILES object (focus/light/custom)
│   │   │   └── breathing.js   # BREATHING_PATTERNS object
│   │   │
│   │   ├── core/
│   │   │   ├── state.js       # State object, constants, defaults
│   │   │   ├── storage.js     # localStorage load/save, day change
│   │   │   └── timer.js       # Timer tick, render, alert triggers
│   │   │
│   │   ├── modules/
│   │   │   ├── wellness.js    # Checklist, celebrate, reset, pause
│   │   │   ├── hydration.js   # Water tracking
│   │   │   ├── stretches.js   # Stretch card + guide overlay
│   │   │   ├── breathing.js   # Breathing exercise overlay
│   │   │   ├── profiles.js    # Profile switching
│   │   │   ├── settings.js    # Settings panel
│   │   │   └── data.js        # Export/import/reset + stats/heatmap
│   │   │
│   │   ├── ui/
│   │   │   ├── audio.js       # Web Audio API sound system
│   │   │   └── notifications.js # Toast, browser notifications, quotes
│   │   │
│   │   ├── events.js          # Event listeners, keyboard shortcuts
│   │   └── main.js            # App initialization
│   │
│   └── template.html          # HTML structure with placeholders
│
├── dist/
│   └── wellness_loop.html     # Built single-file output
│
├── build.js                   # Build script
└── CLAUDE.md                  # This file
```

### Build System

The app uses a simple Node.js build script that concatenates source files:

```bash
node build.js
```

This produces `dist/wellness_loop.html` - a self-contained file that works directly in browsers via `file://` protocol.

### Development Workflow

1. Edit source files in `src/`
2. Run `node build.js`
3. Refresh `dist/wellness_loop.html` in browser

## Design System

CSS custom properties are defined in `src/css/variables.css`:

**Colors:**
- `--accent-primary`: #64d2a3 (green) - primary actions, success
- `--accent-warm`: #f5a862 (orange) - warnings, urgency
- `--accent-calm`: #7eb8da (blue) - info, paused state
- `--accent-soft`: #c9a0dc (purple) - stretch card
- `--accent-hydration`: #5bb5f0 (blue) - water tracking

**Each accent has variants:**
- Base: `--accent-primary`
- Dim: `--accent-primary-dim` (15% opacity, for backgrounds)
- Glow: `--accent-primary-glow` (40% opacity, for shadows)

**Spacing/Radius:**
- `--radius-sm/md/lg/xl`: 8px / 12px / 20px / 28px

**Transitions:**
- `--transition-fast`: 0.15s ease
- `--transition-smooth`: 0.3s cubic-bezier
- `--transition-bounce`: 0.4s with overshoot

## Key Modules Reference

### State (`src/js/core/state.js`)

Global state object:
```javascript
State = {
  settings: { mainCycle, visualCycle, hydrationCycle, waterGoal, sound, notifications, hydrationReminders, activeProfile },
  history: [{ timestamp, date, manual? }],
  hydrationHistory: [],
  checks: { eyes, posture, hydration, mental },
  mainRemaining, visualRemaining, hydrationRemaining,  // in seconds
  breakReady, paused, currentStretchIndex, todayWaterCount
}
```

### Timer System (`src/js/core/timer.js`)

- `tick()`: Runs every second, decrements timers, triggers alerts
- `render()`: Updates DOM (timer display, ring progress, status indicators)
- Three concurrent timers: main cycle, visual (20-20-20), hydration

### Wellness Module (`src/js/modules/wellness.js`)

- `toggleCheck(key)`: Toggle checklist item
- `celebrate()`: Log break, play sounds, reset cycle
- `resetCycle(manual)`: Reset all timers and checklist
- `togglePause()`: Pause/resume timers
- `snooze()`: Add 5 minutes to main timer

### Hydration (`src/js/modules/hydration.js`)

- `toggle(glassNum)`: Fill/unfill glasses (cascading)
- `render()`: Update glass display and count

## Common Development Tasks

### Adding a New Stretch

Edit `src/js/config/data.js`:
```javascript
const STRETCHES = [
  // ... existing stretches
  { name: "New Stretch", icon: "🏃", instruction: "Description here", duration: 30 }
];
```

### Adding a Breathing Pattern

Edit `src/js/config/breathing.js`:
```javascript
const BREATHING_PATTERNS = {
  // ... existing patterns
  newPattern: { name: "Display Name", inhale: 4, hold: 4, exhale: 4, holdAfter: 0 }
};
```
Also add a button in `src/template.html` in the breathing overlay.

### Modifying Timer Defaults

Edit `DEFAULT_SETTINGS` in `src/js/core/state.js`:
```javascript
const DEFAULT_SETTINGS = {
  mainCycle: 60,      // minutes
  visualCycle: 20,    // minutes
  hydrationCycle: 45, // minutes
  // ...
};
```

### Adding a New Setting Toggle

1. Add to `DEFAULT_SETTINGS` in `src/js/core/state.js`
2. Add toggle element in `src/template.html`
3. Add to `renderToggles()` mapping in `src/js/modules/settings.js`

### Working on Specific Features

To minimize tokens when working on a specific feature, load only the relevant files:

**Timer/Core logic:** `state.js`, `storage.js`, `timer.js`
**Hydration feature:** `hydration.js`, `components.css` (hydration section)
**Breathing exercise:** `breathing.js` (config + module)
**Settings:** `settings.js`, `data.js` (module)
**Styling:** `variables.css`, `components.css`

## Storage

- **Key:** `wellness_loop_data_v2`
- **Day tracking:** `wellness_last_date` (for hydration reset)
- Data structure matches State's `settings`, `history`, `hydrationHistory`, `todayWaterCount`

## Accessibility

- ARIA labels on interactive elements
- `role` attributes (timer, checkbox, dialog, switch, radiogroup)
- `aria-live` regions for dynamic content
- Keyboard navigation (Tab, Enter, Space, Escape)
- Focus-visible states

## Build Output

The built file (`dist/wellness_loop.html`) is:
- Self-contained (no external dependencies except Google Fonts)
- Works with `file://` protocol (no server needed)
- ~3000 lines, includes all CSS and JS inline
