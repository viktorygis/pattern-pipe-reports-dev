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
  fillColor = "#7a1cac",
  trackColor = "#ececf3",
  barWidth = 450
}) {
  // Безопасное ограничение значения от 0 до 100
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  const barHeight = 5;

  // Процент в виде текста и заполнение шкалы
  const fillWidth = (barWidth * safeValue) / 100;
  // Процент для отображения рядом со шкалой
  const percentText = `${Math.round(safeValue)}%`;

  return {
    stack: [
      {
        text: [
          { text: titleLabel, style: "metricTitle" },
          titleValue
            ? { text: ` — ${titleValue}`, style: "metricScaleLabel" }
            : null,
        ].filter(Boolean),
        margin: [0, 0, 0, 2],
      },
      {
        columns: [
          {
            width: "*",
            stack: [
              {
                canvas: [
                  {
                    type: "rect",
                    x: 0,
                    y: 0,
                    w: barWidth,
                    h: barHeight,
                    r: 2,
                    color: trackColor,
                  },
                  {
                    type: "rect",
                    x: 0,
                    y: 0,
                    w: fillWidth,
                    h: barHeight,
                    r: 2,
                    color: fillColor,
                    opacity: 0.25,
                  },
                ],
              },
            ],
          },
          {
            width: 50,
            text: percentText,
            style: "metricValue",
            alignment: "right",
            margin: [8, -2, 0, 0],
          },
        ],
        columnGap: 0,
        margin: [0, 0, 0, 2],
      },
      description
        ? {
            text: description,
            style: "metricDescription",
            margin: [0, 1, 0, 10],
          }
        : null,
    ].filter(Boolean),
    style: "metricCard",
    margin: [0, 0, 0, 6], // межблочный отступ очень маленький
  };
}