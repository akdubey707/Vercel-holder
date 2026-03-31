/**
 * Add your Vercel-hosted apps here.
 *
 * Fields:
 *   id          - unique string identifier
 *   name        - display name
 *   tagline     - one-line description shown on card
 *   description - longer description shown in modal
 *   category    - used for tab filtering (must match a CATEGORIES entry)
 *   url         - Vercel deployment URL
 *   screenshot  - path to image in /public/screenshots/ OR an external URL
 *   tech        - array of tech-stack badges
 *   status      - "live" | "beta" | "wip"
 */

export const CATEGORIES = [
  { id: 'all',      label: 'All Apps' },
  { id: 'web',      label: 'Web Apps' },
  { id: 'tool',     label: 'Tools' },
  { id: 'game',     label: 'Games' },
  { id: 'other',    label: 'Other' },
]

export const APPS = [
  {
    id: 'example-1',
    name: 'My First App',
    tagline: 'A short tagline for your first Vercel app.',
    description:
      'Replace this entry in src/data/apps.js with your real app. Add the Vercel URL, a screenshot image inside public/screenshots/, and fill in the tech stack.',
    category: 'web',
    url: 'https://vercel.com',
    screenshot: '',          // e.g. '/screenshots/my-first-app.png'
    tech: ['React', 'Tailwind'],
    status: 'live',
  },
  {
    id: 'example-2',
    name: 'My Tool',
    tagline: 'A handy utility built and deployed on Vercel.',
    description:
      'This is a placeholder entry. Edit src/data/apps.js to add your real tools, games, and web apps.',
    category: 'tool',
    url: 'https://vercel.com',
    screenshot: '',
    tech: ['Next.js', 'TypeScript'],
    status: 'beta',
  },
  {
    id: 'example-3',
    name: 'Mini Game',
    tagline: 'A fun browser game deployed on Vercel.',
    description:
      'Replace this with your actual game project. Drop a screenshot PNG in public/screenshots/ and update the path in the screenshot field.',
    category: 'game',
    url: 'https://vercel.com',
    screenshot: '',
    tech: ['Vanilla JS', 'Canvas API'],
    status: 'live',
  },
]
