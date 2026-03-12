import { section, subsection } from "../blocks";
import { PATTERN_GROUPS } from "../patternGroups";

// Цвет по разделу паттернов
const PATTERN_COLORS = {
  "Паттерны ориентации во времени": "#ff9900",
  "Паттерны поведения": "#06eadc",
  "Паттерны коммуникации": "#fa00ff",
  "Паттерны мышления": "#0386ff",
};

// Горизонтальная шкала для процентов в разделе паттернов
function patternBar(percent, color = "#7a1cac") {
  const w = 200, h = 5;
  return {
    canvas: [
      { type: "rect", x: 0, y: 0, w, h, r: 2, color: "#ececf3" },
      // Заполняющая часть с динамической шириной в зависимости от процента
      { type: "rect", x: 0, y: 0, w: (w * percent) / 100, h, r: 2, color, opacity: 0.32 }
    ]
  };
}

function getPercent(obj, key) {
  const value = obj?.[key];
  if (typeof value === "number" && !isNaN(value)) return Math.round(value);
  if (typeof value === "string" && value && !isNaN(parseFloat(value))) return Math.round(parseFloat(value));
  return 0;
}

export function patternsSection(data) {
  const { patterns = {} } = data || {};
  const columnsForBlocks = (blocks, values, color) => {
    // Чередуем блоки по индексам: чётные в левую, нечётные в правую колонку
    const left = [], right = [];
    blocks.forEach((b, i) => (i % 2 === 0 ? left : right).push(...b.items));
    // В каждом блоке нет .group — выводим только сами items
    const renderItem = (pat) => {
      const p = getPercent(values, pat.key);
      return [
        {
          columns: [
            { text: pat.name, style: "percentageText", width: "*" },
            { text: `${p}%`, style: "percentageCell", width: 32, margin: [0, 3, 0, 0], alignment: "right" }
          ],
          margin: [0, 0, 0, 0],
        },
        // Горизонтальная шкала для процента
        { stack: [patternBar(p, color)], margin: [0, -2, 0, 8] }
      ];
    };
    return {
      columns: [
        { width: "49%", stack: left.flatMap(renderItem) },
        { width: "49%", stack: right.flatMap(renderItem) }
      ],
      columnGap: 10,
      margin: [0, 0, 0, 12],
    };
  };

  const content = [section("Паттерны")];

  PATTERN_GROUPS.forEach((cat) => {
    let values;
    if (cat.title.includes("времени")) values = patterns.time_organization;
    else if (cat.title.includes("поведения")) values = patterns.behavior;
    else if (cat.title.includes("коммуникации")) values = patterns.communication;
    else if (cat.title.includes("мышления")) values = patterns.thinking;
    else values = {};

    const blockTitle = cat.title.replace(/^[\d.\s]+/, "").trim();
    const blockColor = PATTERN_COLORS[blockTitle] || "#7a1cac";

    content.push(subsection(cat.title));
    content.push(columnsForBlocks(cat.blocks, values || {}, blockColor));
  });

  return content;
}