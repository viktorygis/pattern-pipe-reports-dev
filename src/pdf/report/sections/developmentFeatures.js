import { section, subsection, metricScale } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";
import { LABELS } from "../labels";

const COLOR = "#7a1cac";

export function developmentFeaturesSection(data) {
  const dev = data?.development_features || {};
  const wellbeing = dev?.wellbeing_percent || {};

  const potentialAssessment = dev?.potential_assessment || {};
  const paInputs = potentialAssessment?.inputs || {};
  const paScore = potentialAssessment?.score_breakdown || {};
  const additionalFields = dev?.additional_development_fields || {};

  // Универсальный рендер для остальных секций (проценты)
  function renderScalesBlock(dataObj, keys, color = COLOR) {
    return keys
      .map((key) => {
        const val = dataObj?.[key];
        if (typeof val === "number" && isFinite(val)) {
          return metricScale({
            titleLabel: LABELS[key] || key,
            value: val,
            fillColor: color,
          });
        }
        if (typeof val === "string" || Array.isArray(val) || typeof val === "boolean") {
          return {
            columns: [
              { text: LABELS[key] || key, style: "metricTitle", width: "*" },
              { text: Array.isArray(val) ? val.join(", ") : String(val), style: "metricScaleLabel", alignment: "right", width: 140 },
            ],
            margin: [0, 0, 0, 5]
          };
        }
        return null;
      })
      .filter(Boolean);
  }
function renderWellbeingScales(dataObj, keys, color = "#7a1cac") {
  return keys
    .map((key) => {
      const val = dataObj?.[key];
      if (typeof val === "number" && isFinite(val)) {
        // Перевод 1–10 в 10–100%
        const percent = Math.round(Math.max(1, Math.min(10, val)) * 10);
        return {
          stack: [
            {
              text: LABELS[key] || key, style: "metricTitle", margin: [0, 0, 0, 2]
            },
            {
              columns: [
                {
                  width: "*",
                  stack: [
                    {
                      canvas: [
                        { type: "rect", x: 0, y: 0, w: 450, h: 5, r: 2, color: "#ececf3" },
                        { type: "rect", x: 0, y: 0, w: (450 * percent) / 100, h: 5, r: 2, color, opacity: 0.25 }
                      ],
                    }
                  ]
                },
                {
                  width: 32,
                  text: String(val), // <--- Выводим 1–10 как есть!
                  style: "metricValue",
                  alignment: "right",
                  margin: [8, -2, 0, 0],
                }
              ],
              columnGap: 0,
              margin: [0, 0, 0, 2]
            }
          ],
          margin: [0, 0, 0, 6],
        };
      }
      return null;
    })
    .filter(Boolean);
}
  return [
    section("Особенности развития"),

    subsection("Самооценка"),
    ...renderWellbeingScales(wellbeing, FIELD_ORDER.developmentWellbeing),

    subsection("Потенциал"),
    ...renderScalesBlock(dev, FIELD_ORDER.developmentMain),

    subsection("Оценка потенциала"),
    ...renderScalesBlock(potentialAssessment, FIELD_ORDER.developmentPotentialAssessment),

    subsection("Входные параметры"),
    ...renderScalesBlock(paInputs, FIELD_ORDER.developmentPotentialAssessmentInputs),

    subsection("Расклад по баллам"),
    ...renderScalesBlock(paScore, FIELD_ORDER.developmentPotentialAssessmentScoreBreakdown),

    subsection("Дополнительные поля развития"),
    ...renderScalesBlock(additionalFields, FIELD_ORDER.additionalDevelopmentFields),
  ];
}