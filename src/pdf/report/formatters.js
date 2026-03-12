// formatters.js - это файл, который содержит функции для форматирования различных типов данных в отчёте по паттернам. Функция formatPercent используется для форматирования чисел в проценты с двумя десятичными знаками, а функция formatValue используется для форматирования значений в зависимости от их типа и ключа. Эти функции помогают сделать данные в PDF-отчёте более читабельными и понятными для пользователей.

export function formatPercent(n) {
  if (typeof n !== "number" || !Number.isFinite(n)) return String(n ?? "");
  return `${n.toFixed(2)}%`.replace(".00%", "%");
}

export function formatValue(key, value) {
  if (value === undefined || value === null) return "";

  if (typeof value === "boolean") return value ? "Да" : "Нет";

  if (Array.isArray(value)) {
    const cleaned = value.map((x) => String(x).trim()).filter(Boolean);
    return cleaned.join("; ");
  }

  if (/_percent$/.test(key) && typeof value === "number") {
    return formatPercent(value);
  }

  if (typeof value === "object") {
    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  }

  if (typeof value === "string") return value.trim();

  return String(value);
}
