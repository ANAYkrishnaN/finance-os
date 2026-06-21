export interface BootstrapPayload {
  user: {
    id: string;
    name: string;
  };
  settings: {
    currency: string;
    locale: string;
    theme: string;
  };
  dashboard: {
    currentBalance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    monthlySavings: number;
    emergencyFundCurrent: number;
    emergencyFundTarget: number;
    debtOutstanding: number;
    goalsFunded: number;
  };
  recommendations: Array<{
    id: string;
    title: string;
    detail: string;
    tone: "info" | "success" | "warning";
  }>;
}
