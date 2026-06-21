# FinanceOS

Phase 1 scaffold for the FinanceOS desktop application.

## Included in this phase

- Electron + React + TypeScript project structure
- TailwindCSS setup and dark themed UI shell
- React Router layout with sidebar navigation
- Zustand app store bootstrap
- SQLite database layer with migrations and seed data
- Dashboard shell populated from local seed/bootstrap payload

## Not included yet

- Cash allocation business logic
- Debt payoff strategy calculations
- Financial health scoring logic
- What-if simulation logic
- Bank integrations or authentication

## Local limitation in this workspace

The current shell does not have `node.exe` available, so dependencies could not be installed and the app could not be executed here. The scaffold is in place, but `npm install` and a first compile/run still need to happen in an environment with Node.js on PATH.
