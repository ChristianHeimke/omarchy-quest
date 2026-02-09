# ⌨️ Omarchy Quest

A gamified learning app to master [Omarchy Linux](https://omarchy.org) keyboard shortcuts in 28 days.

![Omarchy Quest Screenshot](https://img.shields.io/badge/Omarchy-3.x-blue?style=flat-square) ![License](https://img.shields.io/badge/license-MIT-green?style=flat-square) ![Languages](https://img.shields.io/badge/lang-DE%20%7C%20EN-orange?style=flat-square)

## Features

- 🗺️ **Quest Map** — 4 weeks, 25 days, 130+ quests with progressive unlocking
- 📖 **3 Quest Types** — Learn (memorize shortcuts), Quiz (multiple choice), Challenge (hands-on practice)
- ⚡ **XP & Levels** — 10 ranks from Noob 🐣 to Keyboard Ninja 🥷
- 🏅 **10 Badges** — Earn achievements for streaks, milestones, and boss fights
- 🏆 **Weekly Boss Fights** — Prove your knowledge at the end of each week
- 🌐 **DE / EN** — Full German and English language support
- 💾 **Local Progress** — Your progress is saved in your browser (localStorage)
- 📱 **Responsive** — Works on desktop and mobile

## Curriculum

| Week | Focus | Topics |
|------|-------|--------|
| 1 | 🧭 Survival & Orientation | Navigation, windows, workspaces, clipboard, app shortcuts |
| 2 | ⚡ Terminal & Shell Power | Ghostty splits, fzf, Zoxide, ripgrep, Lazygit |
| 3 | 📝 Neovim Fundamentals | Vim modes, movement, editing, LazyVim navigation |
| 4 | 🚀 Advanced | Themes, config, OpenCode, package management |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 18+
- npm or yarn

### Local Development

```bash
git clone https://github.com/YOUR_USERNAME/omarchy-quest.git
cd omarchy-quest
npm install
npm run dev
```

Open http://localhost:5173/omarchy-quest/ in your browser.

### Build for Production

```bash
npm run build
```

The static files will be in the `dist/` directory.

## Deploy to GitHub Pages

### Option 1: GitHub Actions (Recommended)

1. Push this repo to GitHub
2. Go to **Settings → Pages → Source** → select **GitHub Actions**
3. Every push to `main` will auto-deploy

The included `.github/workflows/deploy.yml` handles everything.

### Option 2: Manual Deploy

```bash
# Make sure gh-pages is installed
npm install -D gh-pages

# Update vite.config.js base path to match your repo name
# base: '/your-repo-name/'

npm run deploy
```

Then go to **Settings → Pages → Source** → select **Deploy from a branch** → `gh-pages`.

## Configuration

### Change the Base Path

Edit `vite.config.js` and change the `base` to match your GitHub repository name:

```js
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
})
```

### Add More Quests

Edit `src/quests.js` to add new weeks, days, or individual quests. Each text field uses `{ de: "...", en: "..." }` for bilingual support.

## Tech Stack

- [Vite](https://vitejs.dev) — Build tool
- [React 18](https://react.dev) — UI framework
- No external UI libraries — pure CSS-in-JS for zero dependencies
- Tokyo Night color theme

## Progress Tracking

Progress is stored in the browser's `localStorage` under the key `omarchy-quest-v1`. Each user's progress is completely private and stays on their device. No server, no accounts, no tracking.

To export/import progress, open the browser console:

```js
// Export
copy(localStorage.getItem('omarchy-quest-v1'))

// Import
localStorage.setItem('omarchy-quest-v1', '...paste JSON here...')
```

## License

MIT — feel free to fork, modify, and share.

## Credits

- [Omarchy](https://omarchy.org) by DHH / Basecamp
- Quest data based on the [Omarchy Manual](https://learn.omacom.io)
- Tokyo Night color scheme
