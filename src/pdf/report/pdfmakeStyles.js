export const pdfmakeStyles = {
  reportHeaderInfo: {
    fontSize: 11,
    color: "#505050",
    lineHeight: 1.25,
  },

  h1: {
    fontSize: 20,
    bold: true,
    alignment: "center",
    margin: [0, 0, 0, 15],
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
    margin: [0, 0, 0, 10],
  },

  //Заголовок метрики
  metricTitle: {
    fontSize: 12,
    bold: true,
    color: "#333",
  },

  // Описание метрики (текст под названием и линейкой)
  metricDescription: {
    fontSize: 10,
    color: "#555",
  },

  // Значение метрики (число, например "67%")
  metricValue: {
    fontSize: 12,
    bold: true,
    color: "#7a1cac",
  },

  //
  metricCard: {
    margin: [0, 0, 0, 12],
  },


  //Значение для раздела Речевой анализ
  metricScaleLabel: {
    fontSize: 12,
    color: "#707070",
  },

  metricScaleLabelActive: {
    fontSize: 9,
    bold: true,
    color: "#7a1cac",
  },

  metricScaleEdgeLabel: {
    fontSize: 8,
    color: "#909090",
  },

  tableHeader: {
    bold: true,
    fillColor: "#eeeeee",
    color: "#111",
  },

  tableCellKey: {
    bold: true,
    color: "#222",
  },

  tableCellValue: {
    color: "#333",
  },

  muted: {
    italics: true,
    color: "#666",
  },
  metricScalePercent: {
    fontSize: 10,
    bold: true,
    color: "#111827",
  },
  //Заголовок паттерна
  percentageText: {
    fontSize: 10,
    margin: [0, 0, 0, 5],
  },
};
