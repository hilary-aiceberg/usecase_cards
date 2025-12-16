import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/polymet/layouts/dashboard-layout";
import { UseCasesOverview } from "@/polymet/pages/use-cases-overview";

export default function AiMonitoringApp() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <DashboardLayout>
              <UseCasesOverview />
            </DashboardLayout>
          }
        />

        <Route
          path="/use-case/:id"
          element={
            <DashboardLayout>
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Use Case Detail Page</h1>
                <p className="text-muted-foreground mt-2">Coming soon...</p>
              </div>
            </DashboardLayout>
          }
        />
      </Routes>
    </Router>
  );
}
