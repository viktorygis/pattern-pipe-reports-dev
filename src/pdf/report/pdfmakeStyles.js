export const pdfmakeStyles = {
  // --- Заголовки отчёта/разделов ---
  reportHeaderInfo: {
    fontSize: 11,
    color: "#505050",
    lineHeight: 1.25,
    margin: [0, 0, 0, 8],
  },
  h1: {
    fontSize: 18,
    bold: true,
    alignment: "center",
    margin: [0, 0, 0, 16],
  },
  h2: {
    fontSize: 16,
    bold: true,
    alignment: "center",
    margin: [0, 0, 0, 10],
  },
  h3: {
    fontSize: 14,
    bold: true,
    alignment: "center",
    margin: [0, 0, 0, 8],
  },

  // --- Карточка метрики ---
  metricCard: {
    margin: [0, 0, 0, 16], // финальный отступ снизу каждого блока
  },

  // --- Заголовок метрики (левая часть) ---
  metricTitle: {
    fontSize: 12,
    bold: true,
    color: "#262626",
    alignment: "left",
    margin: [0, 0, 0, 4],
  },

  // --- Категория метрики (справа от заголовка) ---
  metricCategory: {
    fontSize: 11,
    color: "#9b66b7",
    alignment: "right",
    margin: [8, 0, 0, 0], // небольшой отступ слева от заголовка
  },

  // --- Описание/определение метрики ---
  metricInfo: {
    fontSize: 10,
    color: "#888",
    alignment: "left",
    margin: [0, 4, 0, 8], // сверху и снизу равный отступ
  },

  // --- Значение/процент ---
  metricValue: {
    fontSize: 12,
    bold: true,
    color: "#7a1cac",
    alignment: "right",
    margin: [0, 0, 0, 0],
  },

  // --- Линейка ---
  metricScaleBar: {
    margin: [0, 0, 0, 0], // canvas — обычно нулевой отступ, если потребуется для особо крупных метрик, изменяй тут
  },

  metricScaleColumns: {
    margin: [0, 0, 0, 0], // отступ после линейки, например между линейкой и трактовкой
  },

  // --- Трактовка/описание результата ---
  metricDescription: {
    fontSize: 10,
    color: "#9b66b7",
    alignment: "left",
    margin: [0, 0, 0, 0], // сверху побольше, чтобы трактовка чуть отделялась
  },

  // --- Таблицы ---
  tableHeader: {
    bold: true,
    fillColor: "#eeeeee",
    color: "#111",
    margin: [0, 6, 0, 6],
  },
  tableCellKey: {
    bold: true,
    color: "#222",
    margin: [0, 0, 0, 0],
  },
  tableCellValue: {
    color: "#333",
    margin: [0, 0, 0, 0],
  },

  // --- Вспомогательное ---
  muted: {
    italics: true,
    color: "#999",
    margin: [0, 8, 0, 8],
  },

  // --- Раздел паттернов: текст + проценты ---
  // Заголовок группы паттернов внутри раздела
  patternGroupTitle: {
    fontSize: 8,
    color: "#888",
    margin: [0, 10, 0, 4],
  },

  // Название паттерна + линейка + процент
  patternText: {
    fontSize: 11,
    margin: [0, 0, 0, 4],
  },

  //Процент для шкалы паттернов
  percentageCell: {
    fontSize: 11,
    bold: true,
    margin: [0, 0, 0, 0],
    alignment: "right",
  },
  // описание категории для паттернов
  patternCategoryDescription: {
    fontSize: 10,
    color: "#888",
    alignment: "left",
    margin: [0, 4, 0, 4], // сверху и снизу равный отступ
  },
  categoryDescription: {
    fontSize: 11,
    color: "#888",
    alignment: "center",
    margin: [0, 4, 0, 4],
  },

  subCategoryDescription: {
    fontSize: 10,
    color: "#666",
    alignment: "center",
    margin: [0, 4, 0, 4],
  },

  patternListTitle: {
    fontSize: 11,
    bold: true,
    color: "#7a1cac",
  },
  //ЯПП
  patternListItem: {
    fontSize: 11,
    color: "#7a1cac",
    margin: [0, 0, 0, 0],
  },
  //Выпадающие паттерны
  patternListItemOutlier: {
    fontSize: 11,
    color: "#ac1421",
    margin: [0, 0, 0, 0],
  },
  responseTypesDescription: {
    fontSize: 10,
    alignment: "left",
    color: "#888",
  },
  reactionType: {
    fontSize: 12,
    alignment: "center",
  },

  // --- Раздел мета характеристик: проценты + текст ---
  mainOrientationType: {
    fontSize: 12,
    bold: true,
    color: "#7a1cac",
    margin: [0, 16, 0, 0],
  },

  // --- РАЗНОЕ: рендер для метрик без шкалы (категория + трактовка) ---
  // --- Лейблы шкалы ---
  metricScaleLabel: {
    fontSize: 10,
    color: "#707070",
    margin: [0, 0, 0, 0],
  },
  metricScaleLabelActive: {
    fontSize: 9,
    bold: true,
    color: "#7a1cac",
    margin: [0, 4, 0, 0],
  },
  metricScaleEdgeLabel: {
    fontSize: 8,
    color: "#909090",
    margin: [0, 0, 0, 0],
  },
  metricScalePercent: {
    fontSize: 10,
    bold: true,
    color: "#111827",
    margin: [0, 0, 0, 0],
  },
};
