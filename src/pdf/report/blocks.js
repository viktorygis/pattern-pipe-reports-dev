import { formatValue } from "./formatters";
import { LABELS } from "./labels";

export function sectionBreak() {
  return { text: "", pageBreak: "before" };
}

//Категория
export function section(title) {
  return { text: title, style: "h2" };
}

//Подзаголовок в категории
export function subsection(title) {
  return { text: title, style: "h3" };
}

//Таблица ключ-значение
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

//Список метрик с описаниями (для разделов 2.2 и 3.2)
export function metricListWithDescription(valuesObj, keys, descriptionsObj = {}, descriptionMap = {}) {
  const items = [];

  for (const key of keys) {
    const value = formatValue(key, valuesObj ? valuesObj[key] : undefined);
    if (value === "") continue;

    const descriptionKey = descriptionMap[key];
    const description = descriptionKey ? descriptionsObj?.[descriptionKey] : "";

    items.push({
      stack: [
        { text: LABELS[key] || key, style: "metricTitle" },
        { text: value, style: "metricValue", margin: [0, 2, 0, 0] },
        description
          ? {
              text: description,
              style: "metricDescription",
              margin: [0, 4, 0, 0],
            }
          : null,
      ].filter(Boolean),
      style: "metricCard",
      margin: [0, 0, 0, 12],
    });
  }

  if (!items.length) {
    return [{ text: "Нет данных", style: "muted" }];
  }

  return items;
}

//Шкала для метрики с описанием и категорией
export function metricScale({
  titleLabel,
  titleValue = "",
  value,
  description = "",
  fillColor = "#1a91ff",
  trackColor = "#ececf3",
}) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));

  const barWidth = 500;
  const barHeight = 10;

  const fillWidth = (barWidth * safeValue) / 100;

  const percentText = `${Math.round(safeValue)}%`;

  const approxTextWidth = percentText.length * 6;
  const percentX = Math.max(
    6,
    Math.min(barWidth - approxTextWidth - 6, fillWidth - approxTextWidth - 6)
  );

  return {
    stack: [
      {
        text: [
          { text: titleLabel, style: "metricTitle" },
          titleValue ? { text: ` — ${titleValue}`, style: "metricScaleLabel" } : null,
        ].filter(Boolean),
      },

      {
        columns: [
          {
            width: barWidth,
            stack: [
              {
                canvas: [
                  { type: "rect", x: 0, y: 0, w: barWidth, h: barHeight, r: 7, color: trackColor },
                  { type: "rect", x: 0, y: 0, w: fillWidth, h: barHeight, r: 7, color: fillColor, opacity: 0.25 },
                ],
              },
              {
                text: percentText,
                fontSize: 9,
                bold: true,
                color: "#fff",
                margin: [percentX, -barHeight, 0, 0],
              },
            ],
          },
        ],
        margin: [0, 6, 0, 0],
      },

      description
        ? { text: description, style: "metricDescription", margin: [0, 6, 0, 0] }
        : null,
    ].filter(Boolean),
    style: "metricCard",
  };
}
