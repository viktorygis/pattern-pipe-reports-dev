//buildPatternReportDoc.js — сборка PDF-отчёта по паттернам для клиента
//import { clientPassportSection } from "./sections/clientPassport";
import { speechAnalysisSection } from "./sections/speechAnalysis";
import { patternsSection } from "./sections/patterns";
import { metaCharacteristicsSection } from "./sections/metaCharacteristics";
import { developmentFeaturesSection } from "./sections/developmentFeatures";
import { pdfmakeStyles } from "./pdfmakeStyles";
import { pdfHeader } from "./pdfHeader";
import { sectionBreak } from "./blocks";

function formatDate(date) {
  if (!date) return "—";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return String(date);

  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parsed);
}

export function buildPatternReportDoc(data) {
  const fio = data?.client_passport?.fio || "Без ФИО";
  const age = data?.client_passport?.age;
  const sessionDate = data?.client_passport?.date_session;
  const generatedAt = new Date();

  const formattedSessionDate = formatDate(sessionDate);
  const formattedGeneratedAt = formatDate(generatedAt);

  const content = [
    ...pdfHeader({
      fullName: fio,
      age,
      sessionDate: formattedSessionDate,
      generatedAt: formattedGeneratedAt,
    }),

    { text: "Отчёт по паттернам", style: "h1" },

    //...clientPassportSection(data),
    ...speechAnalysisSection(data),
    sectionBreak(),
    ...patternsSection(data),

    sectionBreak(),
    ...metaCharacteristicsSection(data),

    sectionBreak(),
    ...developmentFeaturesSection(data),
  ]
    .flat()
    .filter(Boolean);

  return {
    content,
    styles: pdfmakeStyles,
    defaultStyle: { fontSize: 9, font: "Roboto" },
    pageMargins: [40, 40, 40, 40],
  };
}
