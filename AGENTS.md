# AGENTS.md

## Cursor Cloud specific instructions

This is **FireBreak Pro**, a project estimation web application with the **Precision Strata** estimation shell. Built on Create React App + Netlify Lambda.

### Brand Rules

- Application name: **FireBreak Pro**
- Estimation shell name: **Precision Strata**
- Terminology: always use **Standard Cut** for professional outputs. "Dog Ear" is forbidden.
- Color theme: **Fire-Red** (#FF3C00) primary, **Obsidian Black** (#0B0B0B) background. High-contrast industrial aesthetic.
- The 10% Waste Rule must be applied to all material cost estimates (add 10% overage buffer).

### Environment

- **Node.js**: Available via `source /home/ubuntu/.nvm/nvm.sh` (v22.x LTS)
- **Package manager**: Yarn (`yarn install` to refresh deps)
- **Critical**: Set `export NODE_OPTIONS=--openssl-legacy-provider` before running build or dev server commands. The older webpack version in `react-scripts@3` and `netlify-lambda` uses MD4 hashing which requires this flag with Node 17+.

### Key commands

| Task | Command |
|------|---------|
| Install deps | `yarn install` |
| Dev server (React) | `NODE_OPTIONS=--openssl-legacy-provider yarn start` (port 3000) |
| Lambda dev server | `NODE_OPTIONS=--openssl-legacy-provider yarn start:lambda` (port 9000) |
| Build | `NODE_OPTIONS=--openssl-legacy-provider yarn build` |
| Test | `CI=true yarn test` |
| Lint | `npx eslint src/` |

### Notes

- The actual product lives in `public/index.html` (standalone vanilla JS SPA), not the React boilerplate in `src/App.js`.
- The paywall can be bypassed for testing by clicking the "Review App" toggle in the header.
- Lambda functions are in `src/lambda/` and are served at `http://localhost:9000/.netlify/functions/<name>`.
- No database or Docker is required. The app is entirely client-side.
