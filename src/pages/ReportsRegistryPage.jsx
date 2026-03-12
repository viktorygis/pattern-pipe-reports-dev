import React, { useMemo, useState } from "react";
import pdfMake from "../pdf/pdfmakeClient";
import { buildPatternReportDoc } from "../pdf/report/buildPatternReportDoc";
const mock = [
  {
    id: "R-001",
    createdAt: "2026-03-03",
    fio: "Агафонов Егор Игоревич",
    city: "москва",
    data: {
      client_passport: { fio: "Агафонов Егор Игоревич", age: 28, city: "москва", country: "россия" },
      patterns: { dominant_patterns: "полихронность; аналитичность;", outlier_patterns: "импульсивность;" },
    },
  },
  {
    id: "R-002",
    createdAt: "2026-03-01",
    fio: "Петров Иван Сергеевич",
    city: "санкт‑петербург",
    data: {
      client_passport: { fio: "Петров Иван Сергеевич", age: 33, city: "санкт‑петербург", country: "россия" },
      patterns: { dominant_patterns: "рефлексивность; гибкость;", outlier_patterns: "стабильность;" },
    },
  },
];

export default function ReportsRegistryPage() {
  const [fioFilter, setFioFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [sortDir, setSortDir] = useState("desc");

  const rows = useMemo(() => {
    const f1 = fioFilter.trim().toLowerCase();
    const f2 = cityFilter.trim().toLowerCase();

    const filtered = mock.filter((r) => {
      const okFio = !f1 || r.fio.toLowerCase().includes(f1);
      const okCity = !f2 || (r.city || "").toLowerCase().includes(f2);
      return okFio && okCity;
    });

    filtered.sort((a, b) =>
      sortDir === "asc" ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt)
    );

    return filtered;
  }, [fioFilter, cityFilter, sortDir]);

  const downloadRow = (row) => {
    const doc = buildPatternReportDoc(row.data);
    pdfMake.createPdf(doc).download(`pattern-report-${row.id}.pdf`);
  };

  return (
    <div>
      <h1>Реестр PDF‑отчётов</h1>

      <div style={{ display: "flex", gap: 12, alignItems: "end", flexWrap: "wrap", marginBottom: 12 }}>
        <label>
          ФИО
          <br />
          <input value={fioFilter} onChange={(e) => setFioFilter(e.target.value)} />
        </label>

        <label>
          Город
          <br />
          <input value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} />
        </label>

        <label>
          Сортировка по дате
          <br />
          <select value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
            <option value="desc">Сначала новые</option>
            <option value="asc">Сначала старые</option>
          </select>
        </label>
      </div>

      <table width="100%" cellPadding={8} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
            <th>ID</th>
            <th>Дата</th>
            <th>Фамилия и Имя</th>
            <th>Город</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
              <td>{r.id}</td>
              <td>{r.createdAt}</td>
              <td>{r.fio}</td>
              <td>{r.city}</td>
              <td style={{ textAlign: "right" }}>
                <button onClick={() => downloadRow(r)}>Скачать PDF</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 10, color: "#666" }}>Записей: {rows.length}</div>
    </div>
  );
}