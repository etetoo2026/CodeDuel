# CodeDuel

> Two-panel Monaco editor with diff mode and a challenge timer — your personal interview prep tool

## What it does
Opens two side-by-side Monaco editors (like VS Code). Left panel is the problem statement + starter code, right panel is your solution. A countdown timer simulates interview pressure. When done, diff mode highlights your changes against the expected solution.

## Quick Start
```bash
git clone https://github.com/yourusername/CodeDuel
cd CodeDuel
npm install
npm run dev
# Open http://localhost:5173
```

## Features
- Dual Monaco editor panels (syntax highlighting for 20+ languages)
- Built-in challenge library: arrays, trees, graphs, DP, strings
- Countdown timer with configurable duration (15 / 30 / 45 / 60 min)
- Diff mode: compare your solution against reference
- Run code in-browser via `@pistonapi` or local sandbox
- Save attempts locally — review your history
- Import custom problems via JSON
- Keyboard shortcut to toggle diff: `Ctrl+D`

## Tech Stack
| Tool | Why |
|------|-----|
| React 18 + TypeScript | Component layout |
| `@monaco-editor/react` | VS Code-grade editor |
| `diff` npm package | Myers diff algorithm for comparison |
| Zustand | Timer + challenge state |
| Vite | Dev server |

## Architecture
```
src/
├── editor/
│   ├── DualEditor.tsx     # Left + right Monaco panels
│   └── DiffOverlay.tsx    # Highlights changed lines
├── timer/
│   └── ChallengeTimer.tsx # Countdown + pause/resume
├── challenges/
│   ├── library.ts         # Built-in problem set
│   └── runner.ts          # Code execution bridge
└── store/
    └── sessionStore.ts    # Active challenge + timer state
```
