import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { runMigrations } from "./migrations.js";

type SqliteDatabase = Database.Database;

let db: SqliteDatabase | null = null;

const seedDatabase = (database: Database.Database) => {
  const userCount = Number(
    (database.prepare("SELECT COUNT(*) AS count FROM users").get() as { count: number }).count
  );

  if (userCount > 0) {
    return;
  }

  database.exec(`
    INSERT INTO users (id, name) VALUES ('user-local', 'FinanceOS User');
    INSERT INTO settings (id, currency, locale, theme) VALUES ('settings-local', 'CAD', 'en-CA', 'dark');

    INSERT INTO expense_categories (id, name, is_default) VALUES
      ('cat-housing', 'Housing', 1),
      ('cat-groceries', 'Groceries', 1),
      ('cat-transport', 'Transportation', 1),
      ('cat-utilities', 'Utilities', 1),
      ('cat-subscriptions', 'Subscriptions', 1);

    INSERT INTO income_sources (id, name, type, frequency, amount, notes) VALUES
      ('income-main', 'Primary Contracting', 'variable', 'biweekly', 2850, 'Seeded Phase 1 income source');

    INSERT INTO income_transactions (id, income_source_id, amount, received_at, notes) VALUES
      ('income-txn-1', 'income-main', 2850, '2026-06-14', 'Recent paycheck');

    INSERT INTO emergency_funds (id, fund_type, current_amount, target_amount, coverage_months) VALUES
      ('efund-main', '6_month', 4200, 12000, 1.8);

    INSERT INTO debts (id, name, debt_type, balance, interest_rate, due_date, minimum_payment) VALUES
      ('debt-card-1', 'Rewards Visa', 'credit_card', 3200, 19.99, '2026-06-28', 95);

    INSERT INTO borrowed_money (id, person_name, direction, amount, issued_at, due_date, status, notes) VALUES
      ('borrow-1', 'Alex', 'lent', 250, '2026-05-20', '2026-07-01', 'pending', 'Seeded placeholder entry');

    INSERT INTO investments (id, account_name, account_type, current_value, cost_basis) VALUES
      ('invest-1', 'TFSA Core', 'tfsa', 6800, 6100);

    INSERT INTO financial_goals (id, name, target_amount, current_amount, target_date, priority) VALUES
      ('goal-1', 'Emergency Buffer', 12000, 4200, '2027-02-01', 'high'),
      ('goal-2', 'Laptop Refresh', 2400, 850, '2026-10-15', 'medium');

    INSERT INTO monthly_snapshots (id, snapshot_month, current_balance, total_income, total_expenses, total_savings) VALUES
      ('snap-2026-06', '2026-06', 9180, 5700, 3410, 1125);

    INSERT INTO recommendations (id, title, detail, tone) VALUES
      ('rec-1', 'Phase 1 Seed', 'Seeded dashboard data is active. Recommendation logic arrives in a later phase.', 'info'),
      ('rec-2', 'Emergency Fund Focus', 'Emergency fund progress is surfaced in the shell, but contribution logic is not implemented yet.', 'success'),
      ('rec-3', 'Debt Module Pending', 'Debt forecasting and payoff strategy are intentionally deferred beyond this scaffold.', 'warning');
  `);
};

export const initializeDatabase = async (userDataPath: string): Promise<SqliteDatabase> => {
  if (db) {
    return db;
  }

  const dataDir = path.join(userDataPath, "financeos");
  fs.mkdirSync(dataDir, { recursive: true });

  db = new Database(path.join(dataDir, "financeos.sqlite"));
  db.pragma("journal_mode = WAL");
  runMigrations(db);
  seedDatabase(db);

  return db;
};

export const getDatabase = (): SqliteDatabase => {
  if (!db) {
    throw new Error("Database not initialized");
  }

  return db;
};
