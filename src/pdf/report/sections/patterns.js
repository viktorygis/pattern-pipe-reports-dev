import { section, subsection } from "../blocks";
import { metricCard } from "../blocks/metricCard";
import { PATTERN_GROUPS } from "../patternGroups";
import patternsData from "../../../data/patternsData.json";
import responseTypes from "../../../data/responseTypes.json";
import { METRIC_INFO } from "../metricInfo";

// Цвет по разделу паттернов
const PATTERN_COLORS = {
  "Паттерны ориентации во времени": "#ff9900",
  "Паттерны поведения": "#06eadc",
  "Паттерны коммуникации": "#fa00ff",
  "Паттерны мышления": "#0386ff",
};

function getPercent(obj, key) {
  const value = obj?.[key];
  if (typeof value === "number" && !isNaN(value)) return Math.round(value);
  if (typeof value === "string" && value && !isNaN(parseFloat(value))) return Math.round(parseFloat(value));
  return 0;
}

// Получить описание по русскому названию категории
function getCategoryDescriptionByRu(title) {
  const cat = patternsData.categories.find((c) => c.title.ru === title);
  return cat?.description?.ru || "";
}

// Алгоритм определения типа реагирования
function detectReactionType({ reaction_type = {} }) {
  const percents = [
    { key: "Моноактивный", value: reaction_type.monoactivity_percent ?? 0 },
    { key: "Мультиактивный", value: reaction_type.multiactivity_percent ?? 0 },
    { key: "Реактивный", value: reaction_type.reactivity_percent ?? 0 },
  ];
  return percents.sort((a, b) => b.value - a.value)[0]?.key || "Не определён";
}
function htmlToText(html) {
  // Сохраняет \n для <p>, <br>, <li> и удаляет остальные теги
  return html
    .replace(/<\/(p|h4|li|br)>/gi, "\n")
    .replace(/<li>/gi, "• ")
    .replace(/<[^>]+>/g, "")
    .replace(/\n\s*\n/g, "\n"); // Убирает лишние пустые строки
}
export function patternsSection(data) {
  const { patterns = {} } = data || {};

  // --- Визуализация паттернов по категориям ---
  function columnsForBlocks(blocks, values, color) {
    const left = [],
      right = [];
    blocks.forEach((b, i) => (i % 2 === 0 ? left : right).push(b));
    const renderGroup = (block) =>
      block.items
        .map((pat, idx) => [
          idx === 0 && block.group ? { text: block.group.toUpperCase(), style: "patternGroupTitle" } : null,
          { text: pat.name, style: "patternText" },
          {
            columns: [
              {
                width: "*",
                canvas: [
                  { type: "rect", x: 0, y: 0, w: 200, h: 5, r: 2, color: "#ececf3" },
                  {
                    type: "rect",
                    x: 0,
                    y: 0,
                    w: 2 * getPercent(values, pat.key),
                    h: 5,
                    r: 2,
                    color,
                    opacity: 0.32,
                  },
                ],
              },
              {
                width: 32,
                text: `${getPercent(values, pat.key)}%`,
                style: "percentageCell",
                alignment: "right",
              },
            ],
            columnGap: 0,
          },
        ])
        .flat()
        .filter(Boolean);

    return {
      columns: [
        { width: "49%", stack: left.flatMap(renderGroup) },
        { width: "49%", stack: right.flatMap(renderGroup) },
      ],
      columnGap: 10,
      margin: [0, 0, 0, 20],
    };
  }

  const content = [section("Паттерны")];

  // Первая и вторая страницы категорий паттернов
  let firstPageCats = PATTERN_GROUPS.slice(0, 2);
  let secondPageCats = PATTERN_GROUPS.slice(2, 4);

  // Первая половина категорий
  firstPageCats.forEach((cat) => {
    let values;
    if (cat.title.includes("времени")) values = patterns.time_organization;
    else if (cat.title.includes("поведения")) values = patterns.behavior;
    else if (cat.title.includes("коммуникации")) values = patterns.communication;
    else if (cat.title.includes("мышления")) values = patterns.thinking;
    else values = {};

    const blockColor = PATTERN_COLORS[cat.title.replace(/^[\d.\s]+/, "").trim()] || "#7a1cac";
    const description = getCategoryDescriptionByRu(cat.title);

    content.push(subsection(cat.title));
    if (description) {
      content.push({
        text: description,
        style: "subCategoryDescription",
        margin: [0, 0, 0, 12],
      });
    }
    content.push(columnsForBlocks(cat.blocks, values || {}, blockColor));
  });

  content.push({ text: "", pageBreak: "before" });

  // Вторая половина категорий
  secondPageCats.forEach((cat) => {
    let values;
    if (cat.title.includes("времени")) values = patterns.time_organization;
    else if (cat.title.includes("поведения")) values = patterns.behavior;
    else if (cat.title.includes("коммуникации")) values = patterns.communication;
    else if (cat.title.includes("мышления")) values = patterns.thinking;
    else values = {};

    const blockColor = PATTERN_COLORS[cat.title.replace(/^[\d.\s]+/, "").trim()] || "#7a1cac";
    const description = getCategoryDescriptionByRu(cat.title);

    content.push(subsection(cat.title));
    if (description) {
      content.push({
        text: description,
        style: "subCategoryDescription",
        margin: [0, 0, 0, 12],
      });
    }
    content.push(columnsForBlocks(cat.blocks, values || {}, blockColor));
  });

  content.push({ text: "", pageBreak: "before" });

  // --- Тип реагирования и динамика паттернов — унифицированный metricCard ---
  const { reaction_type = {}, pattern_dynamics = {} } = patterns;
  const reactionType = detectReactionType({ reaction_type });

  content.push(
    { text: "Тип реагирования", style: "h3", margin: [0, 16, 0, 6] },
    {
      text: METRIC_INFO.reaction_type_intro,
      style: "subCategoryDescription",
      margin: [0, 4, 0, 8],
    },
    metricCard({
      label: "Ваш тип реагирования",
      value: reactionType,
      valueStyle: "metricCategory",
      interpretation: responseTypes[reactionType]?.description ? htmlToText(responseTypes[reactionType].description) : "",
    }),

    //разрыв
    { text: "", pageBreak: "before" },

    { text: "Динамика паттернов", style: "h3", margin: [0, 16, 0, 6] },
    {
      text: METRIC_INFO.patterns_dynamics_intro,
      style: "subCategoryDescription",
      margin: [0, 4, 0, 8],
    },
    metricCard({
      label: "Плавность переходов",
      percentValue: pattern_dynamics.transition_smoothness_percent,
      showScale: true,
      description: METRIC_INFO.transition_smoothness_percent,
    }),
    metricCard({
      label: "Смена тем",
      percentValue: pattern_dynamics.topic_switching_percent,
      showScale: true,
      description: METRIC_INFO.topic_switching_percent,
    }),
  );

  // ЯПП
  if (pattern_dynamics.dominant_patterns?.length > 0) {
    content.push(
      metricCard({
        label: "Явно проявленные паттерны",
        description: METRIC_INFO.dominant_patterns,
        list: pattern_dynamics.dominant_patterns,
        listStyle: "patternListItem",
      }),
    );
  }
  // Выпадающие паттерны
  if (pattern_dynamics.outlier_patterns?.length > 0) {
    content.push(
      metricCard({
        label: "Выпадающие паттерны",
        description: METRIC_INFO.outlier_patterns,
        list: pattern_dynamics.outlier_patterns,
        listStyle: "patternListItemOutlier",
      }),
    );
  }

  return content;
}
