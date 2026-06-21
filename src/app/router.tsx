import { createHashRouter } from "react-router-dom";
import { AppShell } from "@/layout/AppShell";
import { DashboardPage } from "@/pages/DashboardPage";
import { PlaceholderPage } from "@/pages/PlaceholderPage";

export const router = createHashRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "income", element: <PlaceholderPage title="Income" /> },
      { path: "expenses", element: <PlaceholderPage title="Expenses" /> },
      { path: "emergency-fund", element: <PlaceholderPage title="Emergency Fund" /> },
      { path: "debt", element: <PlaceholderPage title="Debt" /> },
      { path: "borrowed-money", element: <PlaceholderPage title="Borrowed Money" /> },
      { path: "investments", element: <PlaceholderPage title="Investments" /> },
      { path: "goals", element: <PlaceholderPage title="Goals" /> },
      { path: "reports", element: <PlaceholderPage title="Reports" /> },
      { path: "settings", element: <PlaceholderPage title="Settings" /> }
    ]
  }
]);
