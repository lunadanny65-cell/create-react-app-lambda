# AGENTS.md

## Cursor Cloud specific instructions

This is **FireBreak Pro** (Precision Strata), a project estimation platform. The actual codebase lives in `artifacts/firebreak-pro/`.

### Brand Rules

- Application name: **FireBreak Pro**
- Estimation engine name: **Precision Strata**
- Terminology: always use **Standard Cut** for professional outputs. "Dog Ear" is forbidden.
- Color theme: **Fire-Red** (#FF3C00) primary, **Obsidian Black** (#0B0B0B) background.
- The **10% Waste Rule** (`total × 1.10`) must be applied to all material cost calculations.

### Project Structure

```
artifacts/firebreak-pro/
├── package.json              # pnpm monorepo root
├── pnpm-workspace.yaml
├── api-server/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts          # Express entry point (port 3001)
│       ├── lib/
│       │   ├── constants.ts  # Brand, rate, and waste-rule constants
│       │   ├── types.ts      # TypeScript interfaces
│       │   ├── estimator.ts  # Precision Strata estimation engine
│       │   └── estimator.test.ts
│       └── routes/
│           └── estimate.ts   # POST /api/estimate, GET /api/health
└── src/
    └── theme/
        └── colors.css        # Fire-Red + Obsidian Black CSS variables
```

### Key commands (run from `artifacts/firebreak-pro/api-server/`)

| Task | Command |
|------|---------|
| Install deps | `pnpm install` |
| Dev server | `pnpm dev` (port 3001) |
| Build | `pnpm build` |
| Test | `pnpm test` |
| Lint | `pnpm lint` |

### Environment

- **Node.js**: Available via `source /home/ubuntu/.nvm/nvm.sh` (v22.x LTS)
- **Package manager**: pnpm (install via `npm i -g pnpm` if not present)
- The root `package.json` / `yarn.lock` at `/workspace` is the legacy CRA placeholder scaffold — not the active codebase.

### Notes

- The estimation engine is at `artifacts/firebreak-pro/api-server/src/lib/estimator.ts`.
- Theme CSS is at `artifacts/firebreak-pro/src/theme/colors.css`.
- `public/index.html` has been removed (it was the obsolete placeholder).
