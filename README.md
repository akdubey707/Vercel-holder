# App Showcase

A dark-themed portfolio app to display all your Vercel-hosted projects in one place — with screenshots, descriptions, tech badges, and direct links.

---

## Preview

- Category tabs (All, Web Apps, Tools, Games, Other)
- Search by name, tag, or tech stack
- App cards with screenshot, status badge, and Visit button
- Detail modal with full description and deployment URL

---

## Requirements

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

---

## Step 1 — Clone the repository

```bash
git clone https://github.com/akdubey707/vercel-holder.git
cd vercel-holder
```

---

## Step 2 — Install dependencies

```bash
npm install
```

---

## Step 3 — Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Step 4 — Add your apps

All app data lives in one file:

```
src/data/apps.js
```

Open it and add an entry to the `APPS` array:

```js
{
  id: 'my-app',               // unique string, no spaces
  name: 'My App',             // display name
  tagline: 'One-line pitch',  // shown on the card
  description: 'Longer text shown in the detail modal.',
  category: 'web',            // see categories below
  url: 'https://my-app.vercel.app',
  screenshot: '/screenshots/my-app.png',  // see Step 5
  tech: ['React', 'Tailwind CSS'],
  status: 'live',             // 'live' | 'beta' | 'wip'
}
```

### Available categories

| Value   | Tab label  |
|---------|------------|
| `web`   | Web Apps   |
| `tool`  | Tools      |
| `game`  | Games      |
| `other` | Other      |

### Available status values

| Value  | Badge colour |
|--------|-------------|
| `live` | Green        |
| `beta` | Amber        |
| `wip`  | Grey         |

---

## Step 5 — Add screenshots

1. Take a screenshot of your deployed app (PNG or JPG recommended, 16:9 ratio works best).
2. Copy the image into:

   ```
   public/screenshots/
   ```

3. Set the `screenshot` field in your app entry:

   ```js
   screenshot: '/screenshots/my-app.png'
   ```

If you leave `screenshot` as an empty string `''`, a placeholder icon is shown instead.

---

## Step 6 — Add a new category (optional)

Open `src/data/apps.js` and add an entry to the `CATEGORIES` array:

```js
export const CATEGORIES = [
  { id: 'all',   label: 'All Apps' },
  { id: 'web',   label: 'Web Apps' },
  { id: 'tool',  label: 'Tools' },
  { id: 'game',  label: 'Games' },
  { id: 'other', label: 'Other' },
  { id: 'api',   label: 'APIs' },   // ← your new tab
]
```

Then use that `id` as the `category` value in any app entry.

---

## Step 7 — Build for production

```bash
npm run build
```

Output is placed in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

---

## Step 8 — Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite.

### Option B — Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Framework preset: **Vite**
4. Click **Deploy**

No extra configuration needed — Vercel handles the build automatically.

---

## Project structure

```
vercel-holder/
├── public/
│   ├── favicon.svg
│   └── screenshots/        ← drop your app screenshots here
├── src/
│   ├── components/
│   │   ├── AppCard.jsx     ← individual app card
│   │   ├── AppModal.jsx    ← detail modal
│   │   ├── CategoryTabs.jsx← tab bar
│   │   └── Header.jsx      ← sticky top header
│   ├── data/
│   │   └── apps.js         ← ALL your app entries live here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## Tech stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
