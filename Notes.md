# MindCanvas 🌿

A mindful journaling web application that analyzes unfiltered thoughts and returns compassionate reflections, mood labels, and micro-actions using the Gemini API.

# Tech Stack
- **Frontend:** React, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express
- **AI/LLM:** Google Gemini REST API (`gemini-3.5-flash-lite`)

# MindCanvas — Architecture & Dev Notes

## 1. Data & User Flow
- User writes a raw thought on the main Writing screen and clicks **Reflect**.
- Frontend sends the prompt to `/api/reflect` (or local mock fallback) and receives structured reflection + mood + micro-action.
- Clicking **Save to Journal** stores the entry object (`id`, `thought`, `reflection`, `mood`, `date`) inside browser `localStorage`.
- **Past Journals Drawer** reads from `localStorage`, supports mood filtering (`All`, `Calm`, `Focused`, `Overwhelmed`), and allows deleting entries.

## 2. Component Responsibilities
- `App.jsx`: Holds core state (`entries`, `currentReflection`, `isDrawerOpen`, `selectedMood`) and syncs with `localStorage`.
- `ReflectionCard.jsx`: Renders AI reflection output, mood tag, micro-action, and Save / Write Another actions.
- `JournalDrawer.jsx`: Slide-over drawer displaying saved entries with mood filter pills and empty-state handling.

## 3. Key Decisions & Bug Fixes
- **Filter Default State:** Initialized `selectedMood` as `"All"` instead of `null` to prevent `.toLowerCase()` runtime crashes.
- **Design System:** Cream canvas (`#FAF0D3`), deep green primary accents (`#2D5B27`), and soft peach-cream drawer cards (`#F7E1C7/50`) for a calm, eye-soothing stationery feel.
- **Case-Sensitivity Fix:** Standardized `JournalDrawer.jsx` PascalCase imports across Git and Vite to avoid Linux deployment build errors.
