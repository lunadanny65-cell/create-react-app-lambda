# AGENTS.md

## Cursor Cloud specific instructions

This is a Create React App + Netlify Lambda project ("Luna's Project Estimator").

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
