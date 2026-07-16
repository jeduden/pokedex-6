# Pokédex Project

## Stack
- **Framework**: Vite + React SPA
- **Language**: JavaScript
- **Backend**: None (data from pokeapi.co)
- **Deployment**: GitHub Pages at `/<repo-name>/`

## Getting Started
```bash
npm install      # Install dependencies
npm run dev      # Run local dev server (http://localhost:5173)
npm run build    # Production build to dist/
npm run preview  # Preview the production build
```

## Key Rules
- No backend — all data comes from [pokeapi.co](https://pokeapi.co)
- Site is served at `/pokedex-6/` on GitHub Pages
- Base path configured in `vite.config.js`
- No router (single-page app)

## Definition of Done
- Dependencies installed and `package-lock.json` committed
- `npm run build` succeeds from a clean checkout
- Live page shows content (no blank screen)
- No console errors
- All future changes go through: branch → pull request → merge to main

## Project Structure
```
├── package.json
├── vite.config.js
├── index.html
├── src/
│   ├── main.jsx      # React entry point
│   ├── App.jsx       # Main app component
│   └── index.css     # Global styles
└── .github/
    └── workflows/
        └── deploy.yml  # CI/CD
```

## CI/CD
- On push to `main`: build and deploy to GitHub Pages
- On pull request: build verification
- Uses Node 24 and npm ci (requires package-lock.json)
