import { Link, Route, Routes, Navigate } from "react-router-dom";
import PdfReportPage from "./pages/PdfReportPage";
import ReportsRegistryPage from "./pages/ReportsRegistryPage";

export default function App() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <header style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <Link to="/reports/generate">PDF‑отчёт по паттернам</Link>
        <Link to="/reports">Реестр PDF‑отчётов</Link>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/reports" replace />} />
        <Route path="/reports" element={<ReportsRegistryPage />} />
        <Route path="/reports/generate" element={<PdfReportPage />} />
      </Routes>
    </div>
  );
}