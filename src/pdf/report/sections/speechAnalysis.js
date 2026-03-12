// Раздел 2.2: Речевой анализ
import { section, metricScale } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";

function roundPercentSuffix(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "";
  return `${Math.round(Math.max(0, Math.min(100, n)))}%`;
}

function metricsRow(valuesObj, keys) {
  const cols = keys
    .map((key) => {
      const raw = valuesObj?.[key];
      if (raw === undefined || raw === null || raw === "") return null;

      const valueText = roundPercentSuffix(raw) || String(raw);

      return {
        width: "*",
        stack: [
          {
            text:
              key === "hnr_quality_percent"
                ? "HNR качество"
                : key.replace("_percent", "").toUpperCase(),
            style: "metricScaleLabel",
          },
          { text: valueText, style: "metricValue", margin: [0, 2, 0, 0] },
        ],
      };
    })
    .filter(Boolean);

  if (!cols.length) return [];

  return [
    {
      columns: cols,
      columnGap: 12,
      margin: [0, 4, 0, 8],
    },
  ];
}

export function speechAnalysisSection(data) {
  const speech = data?.speech_analysis || {};
  const interpreted = speech?.interpreted_metrics_percent || {};
  const vibrationality = interpreted?.vibrationality || {};

  const interpretation = speech?.interpretation || {};
  const categorical = interpretation?.categorical_levels || {};
  const textual = interpretation?.textual_interpretation || {};

  return [
    section("Речевой анализ"),

    metricScale({
      titleLabel: "Темп речи",
      titleValue:
        categorical?.tempo || roundPercentSuffix(interpreted?.speech_tempo_percent),
      value: interpreted?.speech_tempo_percent,
      description: textual?.tempo,
    }),

    metricScale({
      titleLabel: "Насыщенность интонации",
      titleValue:
        categorical?.intonation ||
        roundPercentSuffix(interpreted?.intonation_richness_percent),
      value: interpreted?.intonation_richness_percent,
      description: textual?.intonation,
    }),

    metricScale({
      titleLabel: "Плотность речи",
      titleValue:
        categorical?.flight ||
        roundPercentSuffix(interpreted?.speech_density_percent),
      value: interpreted?.speech_density_percent,
      description: textual?.flight,
    }),

    metricScale({
      titleLabel: "Мелодичность",
      titleValue:
        categorical?.melodicity || roundPercentSuffix(interpreted?.melodicity_percent),
      value: interpreted?.melodicity_percent,
      description: textual?.melodicity,
    }),

    metricScale({
      titleLabel: "Уверенность речи",
      titleValue:
        categorical?.confidence ||
        roundPercentSuffix(interpreted?.confidence_percent_voice),
      value: interpreted?.confidence_percent_voice,
      description: textual?.confidence,
    }),

    metricScale({
      titleLabel: "Уникальность звучания",
      titleValue: roundPercentSuffix(interpreted?.uniqueness_percent),
      value: interpreted?.uniqueness_percent,
      description: "",
    }),

    metricScale({
      titleLabel: "Выразительность",
      titleValue:
        categorical?.shannon_variability ||
        roundPercentSuffix(interpreted?.expressiveness_percent),
      value: interpreted?.expressiveness_percent,
      description: textual?.shannon_variability,
    }),

    metricScale({
      titleLabel: "Плавность / связанность",
      titleValue: roundPercentSuffix(interpreted?.pause_fluency_percent),
      value: interpreted?.pause_fluency_percent,
      description: "",
    }),

    metricScale({
      titleLabel: "Качество голоса",
      titleValue:
        categorical?.vibrationality ||
        roundPercentSuffix(interpreted?.overall_voice_quality_percent),
      value: interpreted?.overall_voice_quality_percent,
      description: textual?.vibrationality,
    }),

    // Jitter / Shimmer / HNR — одной горизонтальной строкой, без трактовок
    ...metricsRow(vibrationality, FIELD_ORDER.speechVibrationality),
  ];
}