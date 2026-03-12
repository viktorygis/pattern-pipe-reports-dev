import { formatValue } from "./formatters";
import { LABELS } from "./labels";

//Категория
export function section(title) {
  return { text: title, style: "h2" };
}

//Подзаголовок в категории
export function subsection(title) {
  return { text: title, style: "h3" };
}

//Таблица ключ-значение для произвольного набора полей
export function kvTable(obj, keys) {
  const rows = [];

  for (const key of keys) {
    const val = formatValue(key, obj ? obj[key] : undefined);
    if (val === "") continue;

    //Если для этого ключа есть человекочитаемая метка, используем её, иначе — показываем ключ как есть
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

//Список метрик с описаниями (для разделов 2.1.1 и 2.1.2)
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

//Карточка с горизонтальной шкалой для отображения процентных метрик (для разделов 2.2.1 и 2.2.2)
export function metricScale({
  title,
  value,
  description = "",
  activeCategory = "",
  leftLabel = "Медленный",
  centerLabel = "Средний",
  rightLabel = "Быстрый",
  fillColor = "#7a1cac",
  activeSegmentColor = "#efe7f8",
}) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));

  const barWidth = 500;
  const barHeight = 12;
  const segmentWidth = barWidth / 3;
  const markerX = (barWidth * safeValue) / 100;

  const isLeftActive = activeCategory === leftLabel;
  const isCenterActive = activeCategory === centerLabel;
  const isRightActive = activeCategory === rightLabel;

  // Процент (оставляем как работало), но делаем отступ "вниз" (между процентом и линейкой)
  const percentText = `${safeValue.toFixed(2)}%`;
  const approxTextWidth = percentText.length * 6; // грубая оценка
  const percentX = Math.max(
    0,
    Math.min(barWidth - approxTextWidth, markerX - approxTextWidth / 2)
  );

  return {
    stack: [
      { text: title, style: "metricTitle" },

      {
        stack: [
          {
            columns: [
              {
                width: barWidth,
                stack: [
                  // % над линейкой (как у вас), но с большим зазором до линейки
                  {
                    text: percentText,
                    style: "metricScalePercent",
                    margin: [percentX, 0, 0, 6], // было 2, стало 6
                  },

                  // линейка
                  {
                    canvas: [
                      {
                        type: "rect",
                        x: 0,
                        y: 0,
                        w: segmentWidth,
                        h: barHeight,
                        r: 6,
                        color: isLeftActive ? activeSegmentColor : "#f3f4f6",
                      },
                      {
                        type: "rect",
                        x: segmentWidth,
                        y: 0,
                        w: segmentWidth,
                        h: barHeight,
                        r: 0,
                        color: isCenterActive ? activeSegmentColor : "#ececf3",
                      },
                      {
                        type: "rect",
                        x: segmentWidth * 2,
                        y: 0,
                        w: segmentWidth,
                        h: barHeight,
                        r: 6,
                        color: isRightActive ? activeSegmentColor : "#f3f4f6",
                      },
                      {
                        type: "line",
                        x1: segmentWidth,
                        y1: 0,
                        x2: segmentWidth,
                        y2: barHeight,
                        lineWidth: 1,
                        lineColor: "#d2d2dc",
                      },
                      {
                        type: "line",
                        x1: segmentWidth * 2,
                        y1: 0,
                        x2: segmentWidth * 2,
                        y2: barHeight,
                        lineWidth: 1,
                        lineColor: "#d2d2dc",
                      },
                      {
                        type: "line",
                        x1: markerX,
                        y1: -4,
                        x2: markerX,
                        y2: barHeight + 4,
                        lineWidth: 3,
                        lineColor: fillColor,
                      },
                    ],
                  },
                ],
              },
            ],
            margin: [0, 6, 0, 4],
          },

          // подписи уровней — ВОЗВРАЩАЕМ КАК БЫЛО (под линейкой)
          {
            columns: [
              {
                width: "*",
                text: leftLabel,
                style: isLeftActive ? "metricScaleLabelActive" : "metricScaleLabel",
                alignment: "left",
              },
              {
                width: "*",
                text: centerLabel,
                style: isCenterActive ? "metricScaleLabelActive" : "metricScaleLabel",
                alignment: "center",
              },
              {
                width: "*",
                text: rightLabel,
                style: isRightActive ? "metricScaleLabelActive" : "metricScaleLabel",
                alignment: "right",
              },
            ],
          },
        ],
      },

      description
        ? {
            text: description,
            style: "metricDescription",
            margin: [0, 6, 0, 0],
          }
        : null,
    ].filter(Boolean),
    style: "metricCard",
  };
}