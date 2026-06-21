# Plan: FinanceOS V1

> Source PRD: FinanceOS master PRD provided by the user from `New Text Document.txt`

## Architectural decisions

Durable decisions that apply across all phases:

- **Platform**: Windows-first desktop application built with Electron, React, and TypeScript.
- **Storage**: Local-only SQLite database with migrations; no login, no bank integrations, no internet requirement.
- **Application shape**: Sidebar-driven desktop app with feature modules for dashboard, income, expenses, emergency fund, debt, borrowed money, investments, goals, reports, settings, and simulation.
- **State and validation**: Zustand for client state, Zod for input validation and schema-safe data boundaries.
- **Recommendation approach**: Rule-based recommendation engine in V1. No LLM dependency.
- **Financial priority order**: Bills -> Emergency Fund -> Debt Repayment -> Investments -> Free Spending.
- **Forecasting model**: Forecasts are based on stored income cadence, recurring expenses, current balances, and user-entered targets rather than live external data.
- **Reporting/export boundary**: Reports are generated from local snapshots and transaction data, with export to PDF, CSV, and Excel handled entirely on-device.
- **Design system**: Dark default theme with premium financial dashboard styling, motion, charts, and glassmorphism-inspired surfaces.

---

## Phase 1: App Shell and Local Data Backbone

**User stories**: As a user, I can launch the desktop app, navigate core sections, and save data locally without setup or internet access.

### What to build

Create the Electron desktop shell, React application scaffold, sidebar navigation, shared layout, theme foundations, SQLite schema, migrations, repository layer, validation rules, and seed data flow. This slice should prove that FinanceOS boots quickly, persists local data, and supports end-to-end CRUD plumbing through the app shell.

### Acceptance criteria

- [ ] The app launches as a Windows desktop application with sidebar navigation and a dark default theme.
- [ ] SQLite migrations create the core V1 tables from the PRD and the app can read and write local records.
- [ ] Shared validation, repository, and state patterns are in place for feature modules to build on.
- [ ] Seed data can populate the local database for development and demos.

---

## Phase 2: Income and Expense Tracking Foundation

**User stories**: As a user, I can record irregular income and categorized expenses so the system understands my real cash flow.

### What to build

Deliver the first real financial workflow: adding, editing, and deleting income sources, paychecks, expense categories, and expense transactions. Include support for recurring expenses, multiple income frequencies, and basic summaries that establish monthly income, monthly expenses, trends, and variability.

### Acceptance criteria

- [ ] Users can manage multiple income sources with weekly, biweekly, monthly, and custom frequencies.
- [ ] Users can create default and custom expense categories and manage expense transactions.
- [ ] Monthly summaries show total income, total expenses, and basic category and trend views.
- [ ] The system supports irregular income entries without assuming fixed salary patterns.

---

## Phase 3: Emergency Fund Command Center

**User stories**: As a user, I can define my emergency fund target and see how close I am, because stability is the app's first priority.

### What to build

Introduce the emergency fund workflow as the first high-value recommendation surface. Users define fund type and targets, the system calculates coverage, progress, remaining amount, and provides paycheck-level contribution suggestions based on current inflows and expenses.

### Acceptance criteria

- [ ] Users can define starter, 3-month, 6-month, 12-month, or custom emergency fund targets.
- [ ] The app calculates current fund value, target value, coverage months, progress percentage, and remaining gap.
- [ ] After income is recorded, the app can recommend a next emergency fund contribution amount.
- [ ] The emergency fund view is understandable on its own without using other advanced modules.

---

## Phase 4: Debt Tracking and Payoff Strategy

**User stories**: As a user, I can track debts and compare payoff strategies so I know how to reduce balances efficiently.

### What to build

Add debt accounts, payments, repayment strategy modeling, and payoff forecasting. Support common debt types and show minimum obligations, payoff timeline, strategy comparison, and estimated interest/time savings from extra payments.

### Acceptance criteria

- [ ] Users can manage debts with balances, rates, due dates, and minimum payments.
- [ ] Debt payments are recorded and reflected in payoff progress.
- [ ] Users can view snowball and avalanche style payoff recommendations.
- [ ] The app forecasts payoff timelines and explains the impact of extra payments.

---

## Phase 5: Paycheck Allocation Engine

**User stories**: As a user, I can see how each paycheck should be split across bills, emergency fund, debt, investing, and free spending.

### What to build

Implement the core allocation engine using the PRD priority order. The engine should consume income, upcoming obligations, emergency fund gap, debt needs, and available investment room to produce a clear per-paycheck recommendation with visual breakdown.

### Acceptance criteria

- [ ] Each paycheck can produce a recommended allocation across the five priority buckets.
- [ ] Allocation logic reflects bills first, then emergency fund, then debt, then investments, then discretionary cash.
- [ ] The recommendation is displayed visually and is easy to review from the main product flow.
- [ ] Recommendations update when source inputs such as paychecks, expenses, or debt balances change.

---

## Phase 6: Dashboard and Financial Health Score

**User stories**: As a user, I can open the app and immediately understand my financial position, risks, and next best actions.

### What to build

Build the primary dashboard experience with KPI cards, progress widgets, charts, forecasts, upcoming bills, allocation recommendations, and the financial health score. This phase turns the underlying data model into an operational home screen.

### Acceptance criteria

- [ ] The dashboard shows current balance, monthly income, monthly expenses, monthly savings, and progress across emergency fund, debt, and goals.
- [ ] Upcoming bills and allocation recommendations are visible from the dashboard.
- [ ] The financial health score is calculated on a 0-100 scale and explains the major drivers.
- [ ] Dashboard interactions remain fast enough to feel immediate on local data volumes.

---

## Phase 7: Goals, Borrowed Money, and Basic Investments

**User stories**: As a user, I can track personal goals, money owed between people, and investment balances without mixing those concerns together.

### What to build

Add the secondary financial tracking modules that round out the operating system: goals with forecast completion, borrowed-versus-lent money tracking, and basic investment account tracking without trading or live pricing.

### Acceptance criteria

- [ ] Users can create financial goals with target amounts, target dates, priorities, and forecast completion dates.
- [ ] Users can track borrowed and lent money separately from formal debts, including status and net position.
- [ ] Users can track investment account balances, contributions, gain/loss, and allocation breakdowns.
- [ ] These modules feed the dashboard and recommendation context where relevant.

---

## Phase 8: Recommendation Layer and What-If Simulator

**User stories**: As a user, I can understand the consequences of spending decisions and receive concrete recommendations about improving stability.

### What to build

Expand the rule-based intelligence layer with actionable recommendations and a what-if simulator. Recommendations should explain changes in spending, fund progress, debt payoff gains, and investment capacity. The simulator should estimate the impact of a proposed purchase on emergency fund timing, goal timing, debt progress, and investing.

### Acceptance criteria

- [ ] The app surfaces plain-language rule-based recommendations tied to the user's actual data.
- [ ] Recommendation outputs cover expense spikes, emergency fund projections, debt acceleration, and contribution capacity.
- [ ] Users can enter a proposed purchase and see projected delays or tradeoffs across key financial objectives.
- [ ] Recommendation and simulator outputs are explainable rather than opaque.

---

## Phase 9: Reports, Export, and Production Readiness

**User stories**: As a user, I can review historical performance, export my data, and install a polished desktop build that feels complete.

### What to build

Finish the app with reports, exports, packaging, documentation, and hardening. Create monthly and domain-specific reports, local export options, installer packaging, build scripts, installation guidance, and development documentation. This phase should also cover performance verification against the PRD targets.

### Acceptance criteria

- [ ] The app supports monthly, income, expense, debt, emergency fund, and goal progress reports.
- [ ] Users can export reports or data to PDF, CSV, and Excel formats.
- [ ] The project includes development setup docs, build scripts, and Windows packaging configuration.
- [ ] The release candidate is verified against startup, dashboard latency, and local data scale targets from the PRD.
