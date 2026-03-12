import logoBase64 from "./logo";

export function pdfHeader({ fullName = "", age, sessionDate = "", generatedAt = "" } = {}) {
  const content = [];

  content.push({
    columns: [
      {
        text: "www.ai4g.ru",
        link: "https://ai4g.ru/",
        color: "#007BFF",
        fontSize: 12,
        margin: [0, 10, 0, 0],
        bold: true,
      },
      {
        image: logoBase64,
        width: 90,
        height: 36,
        alignment: "center",
        margin: [0, 0, 0, 0],
      },
      {
        text: "Пройти Тест Паттернов",
        link: "https://ai4g.ru/pattern-test",
        color: "#007BFF",
        fontSize: 12,
        margin: [0, 10, 0, 0],
        alignment: "right",
      },
    ],
    margin: [0, 0, 0, 10],
  });

  content.push({
    canvas: [{ type: "rect", x: 0, y: 0, w: 515, h: 2, color: "#ff008a" }],
    margin: [0, 0, 0, 12],
  });

  content.push({
    columns: [
      {
        stack: [
          fullName
            ? {
                text: [{ text: "ФИО: ", bold: true }, { text: fullName }],
                style: "reportHeaderInfo",
                alignment: "left",
              }
            : null,
          age !== undefined && age !== null && age !== ""
            ? {
                text: [{ text: "Возраст: ", bold: true }, { text: String(age) }],
                style: "reportHeaderInfo",
                alignment: "left",
                margin: [0, 2, 0, 0],
              }
            : null,
        ].filter(Boolean),
      },
      {
        stack: [
          sessionDate
            ? {
                text: [{ text: "Дата сессии: ", bold: true }, { text: sessionDate }],
                style: "reportHeaderInfo",
                alignment: "right",
              }
            : null,
          generatedAt
            ? {
                text: [{ text: "Дата отчёта: ", bold: true }, { text: generatedAt }],
                style: "reportHeaderInfo",
                alignment: "right",
                margin: [0, 2, 0, 0],
              }
            : null,
        ].filter(Boolean),
      },
    ],
    margin: [0, 0, 0, 30],
  });

  return content;
}
