import type { BootstrapPayload } from "../../../shared/bootstrap.js";
import { getDatabase } from "../connection.js";

export const bootstrapRepository = {
  getBootstrapPayload(): BootstrapPayload {
    const db = getDatabase();

    const user = db.prepare("SELECT id, name FROM users LIMIT 1").get() as {
      id: string;
      name: string;
    };
    const settings = db
      .prepare("SELECT currency, locale, theme FROM settings LIMIT 1")
      .get() as BootstrapPayload["settings"];
    const snapshot = db
      .prepare(
        `
        SELECT current_balance, total_income, total_expenses, total_savings
        FROM monthly_snapshots
        ORDER BY snapshot_month DESC
        LIMIT 1
      `
      )
      .get() as {
      current_balance: number;
      total_income: number;
      total_expenses: number;
      total_savings: number;
    };
    const emergencyFund = db
      .prepare("SELECT current_amount, target_amount FROM emergency_funds LIMIT 1")
      .get() as {
      current_amount: number;
      target_amount: number;
    };
    const debt = db.prepare("SELECT COALESCE(SUM(balance), 0) AS total FROM debts").get() as {
      total: number;
    };
    const goals = db
      .prepare("SELECT COALESCE(SUM(current_amount), 0) AS total FROM financial_goals")
      .get() as { total: number };
    const recommendations = db
      .prepare("SELECT id, title, detail, tone FROM recommendations ORDER BY created_at ASC")
      .all() as BootstrapPayload["recommendations"];

    return {
      user,
      settings,
      dashboard: {
        currentBalance: snapshot.current_balance,
        monthlyIncome: snapshot.total_income,
        monthlyExpenses: snapshot.total_expenses,
        monthlySavings: snapshot.total_savings,
        emergencyFundCurrent: emergencyFund.current_amount,
        emergencyFundTarget: emergencyFund.target_amount,
        debtOutstanding: debt.total,
        goalsFunded: goals.total
      },
      recommendations
    };
  }
};
