# Universal React + Vite SPA Template

You are working in a Universal Single Page Application (SPA) built with React and Vite (SWC). This template is designed to connect to any backend API.

## Core Architecture
- **Framework**: React 19 (Functional components only)
- **Build Tool**: Vite
- **Routing**: React Router v7
- **State Management**: Zustand (client state) + React Query v5 (server state / API caching)
- **Styling**: Tailwind CSS v4 (utility classes in JSX — no CSS Modules)
- **UI Primitives**: Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-slot`)
- **Icons**: Lucide React

## Folder Structure
```
src/
├── routes/          # Route config + layouts (PublicLayout, PrivateLayout)
├── features/        # Feature folders — components, hooks, types scoped per feature
├── hooks/           # Shared React Query hooks (useXxx.ts)
├── services/        # API client (api.ts) + resource services
├── store/           # Zustand stores (xxx.store.ts)
├── components/      # Truly global shared UI components (ui/Button, ui/Modal, etc.)
├── types/           # Global shared TypeScript types
├── App.tsx          # Renders <AppRoutes />
└── main.tsx         # Entry point — QueryClient + BrowserRouter providers
```

## Development Rules
1. **API Encapsulation**: All API calls must go through `src/services/api.ts` and be wrapped in React Query hooks in `src/hooks/`. Never call `fetch` directly in components.
2. **Immutability**: Never mutate state directly in Zustand or React. Always return new objects.
3. **No Next.js Features**: This is a pure Vite SPA. No Server Components, Server Actions, or `app` directory.
4. **Feature Isolation**: Keep feature-specific code inside `src/features/<feature-name>/`. Shared code goes in `hooks/`, `store/`, or `services/`.
5. **Tailwind CSS**: Use utility classes directly in JSX. Only use `index.css` for styles that can't be expressed with utilities (e.g. custom CSS variables, base resets). Do not create `.module.css` files.
6. **ECC Compliance**: Follow `frontend-patterns.md`, `tdd-workflow.md`, and `security.md` rules in `.agent/` or `.cursor/` directories.

## Environment Variables
- `VITE_API_URL` — base URL for the API (set in `.env`)
