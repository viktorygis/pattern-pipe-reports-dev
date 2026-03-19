import { LABELS } from "../labels";

export function metricCard({
  key,
  label,
  value,
  valueStyle = "metricCategory",
  description,
  showScale,
  percentValue,
  percentStyle = "metricValue",
  list,
  listStyle = "patternListItem",
  interpretation,
  margin = [0,0,0,14]
}) {
  return {
    stack: [
      // Заголовок — категория (через дефис)
      {
        text: [
          { text: label || LABELS[key] || key, style: "metricTitle" },
          (value !== undefined && value !== null && value !== "")
            ? [ { text: " — ", style: "metricTitle" }, { text: value, style: valueStyle } ]
            : null,
        ].flat().filter(Boolean),
        margin: [0, 0, 0, 4],
      },
      description && { text: description, style: "metricInfo", margin: [0, 0, 0, 8] },
      (showScale && typeof percentValue === "number" && !isNaN(percentValue)) && {
        columns: [
          {
            width: "*",
            canvas: [
              { type: "rect", x: 0, y: 0, w: 450, h: 5, r: 2, color: "#ececf3" },
              { type: "rect", x: 0, y: 0, w: Math.max(0, Math.min(450, percentValue*4.5)), h: 5, r: 2, color: "#7a1cac", opacity: 0.25 },
            ],
            style: "metricScaleBar"
          },
          {
            width: 50,
            text: `${Math.round(percentValue)}%`,
            style: percentStyle,
            alignment: "right",
          },
        ],
        style: "metricScaleColumns",
        margin: [0, 0, 0, 0]
      },
      // Список (если есть)
      Array.isArray(list) && list.length && {
        ul: list.map((x) => ({ text: x, style: listStyle })),
        margin: [0, 2, 0, 4]
      },
      interpretation && { text: interpretation, style: "metricDescription", margin: [0, 0, 0, 0] },
    ].filter(Boolean),
    style: "metricCard",
    margin,
  };
}