# SkillBridge
hackathon project 


## Web app

React + TypeScript + Vite + Tailwind CSS. Auth is mocked; there is no backend yet.

### Run it

```sh
npm install
cp .env.example .env.local
npm run dev
```

Sign in with `demo@teamforge.dev` / `password123`. Run `npm run typecheck` and `npm run lint` before pushing.

To preview failures, open `/login?mock=google-cancelled` or `/login?mock=network`.

### Where things are

| Path | Purpose |
| --- | --- |
| `src/styles/tokens.css` | Design tokens, mapped to utilities in `tailwind.config.ts` |
| `src/components/ui/` | Reusable components, all shown at `/styleguide` |
| `src/layouts/AuthLayout.tsx` | Shell for sign-in, sign-up and password reset |
| `src/intro/` | Opening animation, played when the app loads on the sign-in page |
| `src/config/brand.ts` | Product name and tagline |
| `src/services/auth/` | Auth contract, mock and backend stubs |

### Connecting the Spring Boot backend

1. In `src/services/auth/authService.ts`, fill in `backendAuthService`. The `TODO(backend)` comments on the mock describe each call.
2. Reject with an `AuthError` code (`INVALID_CREDENTIALS`, `NETWORK`, `GOOGLE_CANCELLED`) so the UI shows the right message.
3. Restore the session on load in `src/context/AuthProvider.tsx`.
4. Set `VITE_USE_MOCK_AUTH=false`.

`VITE_` variables are public. Keep client secrets on the backend.
