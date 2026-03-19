// blocks.js — переиспользуемые строительные блоки PDF (section, subsection, kvTable, metricScale и др.)

import { formatValue } from "./formatters";
import { LABELS } from "./labels";

// Разделитель (страница)
export function sectionBreak() {
  return { text: "", pageBreak: "before" };
}

// Категория секции
export function section(title) {
  return { text: title, style: "h2" };
}

// Подраздел секции
export function subsection(title) {
  return { text: title, style: "h3" };
}

// Таблица ключ-значение
export function kvTable(obj, keys) {
  const rows = [];

  for (const key of keys) {
    const val = formatValue(key, obj ? obj[key] : undefined);
    if (val === "") continue;

    rows.push([
      { text: LABELS[key] || key, style: "tableCellKey" },
      { text: val, style: "tableCellValue" },
    ]);
  }

  if (!rows.length) {
    return { text: "Нет данных", style: "muted" };
  }

  return {
    table: {
      headerRows: 1,
      widths: ["40%", "60%"],
      body: [
        [
          { text: "Показатель", style: "tableHeader" },
          { text: "Значение", style: "tableHeader" },
        ],
        ...rows,
      ],
    },
    layout: "lightHorizontalLines",
    margin: [0, 0, 0, 8],
  };
}

// Категория + трактовка для метрик без шкалы
export function categoryTrait(label, value, description = "", interpretation = "") {
  return {
    stack: [
      // выводим label и value в одну строку
      {
        text: [{ text: label, style: "metricTitle" }, value ? { text: ` — ${value}`, style: "metricCategory" } : null].filter(Boolean),
      },
      description ? { text: description, style: "metricInfo" } : null,
      interpretation ? { text: interpretation, style: "metricDescription" } : null,
    ].filter(Boolean),
    style: "metricCard",
  };
}
// Универсальный блок "метрика с заголовком, описанием, категорией, шкалой, трактовкой"
export function metricScale({ key, rawValue, category, description, interpretation, showBar = true }) {
  // Значение для линейки
  const hasValue = typeof rawValue === "number" && !isNaN(rawValue);

  return {
    stack: [
      // --- 1. Строка: название — категория ---
      {
        text: [{ text: LABELS[key] || key, style: "metricTitle" }, category ? { text: ` — ${category}`, style: "metricCategory" } : null].filter(Boolean),
      },

      // --- 2. Описание ---
      description ? { text: description, style: "metricInfo" } : null,

      // --- 3. Линейка + процент (ТОЛЬКО если есть значение) ---
      hasValue && showBar
        ? {
            columns: [
              {
                width: "*",
                canvas: [
                  {
                    type: "rect",
                    x: 0,
                    y: 0,
                    w: 450,
                    h: 5,
                    r: 2,
                    color: "#ececf3",
                  },
                  {
                    type: "rect",
                    x: 0,
                    y: 0,
                    w: Math.max(0, Math.min(450, Number(rawValue) * 4.5)),
                    h: 5,
                    r: 2,
                    color: "#7a1cac",
                    opacity: 0.25,
                  },
                ],
                style: "metricScaleBar",
              },
              {
                width: 50,
                text: `${Math.round(Number(rawValue))}%`,
                style: "metricValue",
                alignment: "right",
                // margin: [0, 0, 0, 0], // используем margin только из styles
              },
            ],
            style: "metricScaleColumns",
          }
        : null,

      // --- 4. Трактовка ---
      interpretation ? { text: interpretation, style: "metricDescription" } : null,
    ].filter(Boolean),
    style: "metricCard",
  };
}
