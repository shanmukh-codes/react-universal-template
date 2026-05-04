# React Universal Template

A production-ready React SPA starter with full AI IDE support (Kiro, Cursor, Claude Code, Gemini CLI, OpenCode).

## Stack

| Layer | Library |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite |
| Routing | React Router v7 |
| Client State | Zustand v5 |
| Server State | TanStack React Query v5 |
| UI Primitives | Radix UI |
| Icons | Lucide React |
| Styling | Tailwind CSS v4 |

## Getting Started

```bash
npm install
cp .env.example .env   # set VITE_API_URL
npm run dev
```

## Project Structure

```
src/
│
├── routes/                        # Route config and layouts
│   ├── index.tsx                  # Central <AppRoutes /> — add all routes here
│   ├── PublicLayout.tsx           # Unauthenticated layout (header + footer)
│   └── PrivateLayout.tsx          # Authenticated layout (sidebar + auth guard)
│
├── features/                      # One folder per feature/domain
│   └── <feature-name>/
│       ├── components/            # UI components scoped to this feature
│       │   └── FeatureCard.tsx
│       ├── hooks/                 # React Query hooks for this feature only
│       │   └── useFeature.ts
│       ├── types.ts               # TypeScript types for this feature
│       └── FeaturePage.tsx        # Route-level page component
│
├── hooks/                         # Shared hooks used across multiple features
│   └── useDebounce.ts
│
├── services/                      # API layer
│   ├── api.ts                     # Base fetch client with error handling
│   └── <resource>.service.ts      # e.g. users.service.ts, posts.service.ts
│
├── store/                         # Zustand stores — one file per domain slice
│   └── <slice>.store.ts
│
├── components/                    # Truly global/shared UI components
│   └── ui/
│       ├── Button.tsx
│       └── Modal.tsx
│
├── types/                         # Global shared TypeScript types
│   └── api.types.ts
│
├── App.tsx                        # Renders <AppRoutes />
├── main.tsx                       # Entry — QueryClient + BrowserRouter providers
└── index.css                      # Tailwind import + CSS variables
```

## Conventions

**Where does new code go?**

| What | Where |
|---|---|
| New page | `src/features/<name>/<Name>Page.tsx` + route in `src/routes/index.tsx` |
| API call | `src/services/api.ts` (base) or `src/services/<resource>.service.ts` |
| Data fetching hook | `src/hooks/use<Resource>.ts` (shared) or `src/features/<name>/hooks/` (scoped) |
| Client/UI state | `src/store/<slice>.store.ts` |
| Shared component | `src/components/ui/<Component>.tsx` |
| Feature-only component | `src/features/<name>/components/<Component>.tsx` |

**Rules**
- API calls go through `src/services/api.ts`, wrapped in React Query hooks — never raw `fetch` in components
- If something is used by one feature → lives inside that feature folder
- If two or more features use it → moves up to the shared level (`hooks/`, `components/`, `store/`)
- Styling with Tailwind utility classes directly in JSX. Use `index.css` only for things utilities can't express.

## Routes

Routes are defined in `src/routes/index.tsx`. Two layouts are provided:

- `PublicLayout` — header + footer, no auth required
- `PrivateLayout` — sidebar nav, redirects to `/` if not authenticated

To add a new page:
1. Create `src/features/<name>/<Name>Page.tsx`
2. Add a `<Route>` inside the appropriate layout in `src/routes/index.tsx`

## Example Files

These files are included as patterns to copy from — delete them once you have real features:

- `src/hooks/useExample.ts` — React Query hook pattern
- `src/store/app.store.ts` — Zustand store pattern (replace with your own slices)
- `src/features/home/` — example feature folder structure

## Environment Variables

```bash
VITE_API_URL=https://your-api.com
```

## AI IDE Support

This template includes ECC (Everything Claude Code) configurations for:

| IDE / CLI | Config Location |
|---|---|
| Kiro | `.kiro/` |
| Cursor | `.cursor/` |
| Claude Code | `CLAUDE.md` + `.agent/` |
| Gemini CLI | `GEMINI.md` |
| OpenCode | `.opencode/` |

Run `.kiro/install.sh /path/to/project` to install the Kiro agent setup into any new project.

## Scripts

```bash
npm run dev       # Start dev server
npm run build     # Type-check + build
npm run lint      # ESLint
npm run preview   # Preview production build
```
