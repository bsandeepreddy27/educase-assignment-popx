# PopX — React Auth UI (Demo)

This repository is a small React + Vite demo that reproduces a mobile-styled authentication UI for the PopX design. It's a UI prototype intended to show flows and visuals — not production authentication.

What you get
- Welcome screen with two CTAs: "Create Account" and "Already Registered? Login".
- Create Account form that saves a demo user to `localStorage`.
- Sign In form that verifies credentials against the stored demo user.
- Account Settings page that displays the user's name, email, avatar and profile area.

How the demo auth works (simple)
1. Create account: form saves object to `localStorage` under the key `user`.
2. Sign in: form reads `localStorage.user` and compares email/password. On success, sets `localStorage.isLoggedIn = "true"` and navigates to `/home`.

Quick start
1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Open the URL printed by Vite (usually http://localhost:5173)

Routes
- `/` — Welcome
- `/signup` — Create Account
- `/signin` — Sign In
- `/home` — Account Settings (demo-protected)

Local assets
Place images in `public/` and reference them with leading `/` paths. This demo uses:
- `/Ellipse 114.png` and `/Ellipse 114@2x.png` — avatar images
- `/Group 1585.svg` — camera badge SVG

Files to check
- `src/pages/Welcome.jsx` — landing UI
- `src/pages/CreateAccount.jsx` — signup form (saves to `localStorage`)
- `src/pages/SignIn.jsx` — sign-in form (reads `localStorage`)
- `src/pages/AccountSettings.jsx` — profile / account settings layout
- `src/index.css` — global styles for layout and components


