import { section, subsection, metricListWithDescription, metricScale } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";
import {
  TEMPO_CATEGORIES,
  FLIGHT_CATEGORIES,
  INTONATION_CATEGORIES,
  MELODICITY_CATEGORIES,
  CONFIDENCE_CATEGORIES,
  SHANNON_VARIABILITY_CATEGORIES,
  VIBRATIONALITY_CATEGORIES,
} from "../constants";

const SPEECH_TEXTUAL_MAP = {
  speech_tempo_percent: "tempo",
  intonation_richness_percent: "intonation",
  melodicity_percent: "melodicity",
  speech_density_percent: "flight",
  confidence_percent_voice: "confidence",
  uniqueness_percent: "uniqueness",
  expressiveness_percent: "shannon_index",
  pause_fluency_percent: "flight",
  overall_voice_quality_percent: "vibrationality",
  jitter_percent: "vibrationality",
  shimmer_percent: "vibrationality",
  hnr_quality_percent: "vibrationality",
};

function pickActive(active, allowed) {
  return allowed.includes(active) ? active : "";
}

export function speechAnalysisSection(data) {
  const speech = data?.speech_analysis || {};
  const interpreted = speech?.interpreted_metrics_percent || {};
  const vibrationality = interpreted?.vibrationality || {};

  const interpretation = speech?.interpretation || {};
  const categorical = interpretation?.categorical_levels || {};
  const textual = interpretation?.textual_interpretation || {};

  const speechMetricsWithoutTempo = FIELD_ORDER.speechMetricsPercent.filter(
    (key) => key !== "speech_tempo_percent"
  );

  return [
    section("Речевой анализ"),

    metricScale({
      //title
      title: "Темп речи",
      //value для отображения процента на шкале берем
      value: interpreted?.speech_tempo_percent,
      description: textual?.tempo,
      activeCategory: pickActive(categorical?.tempo, TEMPO_CATEGORIES),
      leftLabel: TEMPO_CATEGORIES[0],
      centerLabel: TEMPO_CATEGORIES[1],
      rightLabel: TEMPO_CATEGORIES[2],
      valueMode: "percentOnly", // NEW
    }),

    metricScale({
      title: "Насыщенность интонации",
      value: interpreted?.intonation_richness_percent,
      description: textual?.intonation,
      activeCategory: pickActive(categorical?.intonation, INTONATION_CATEGORIES),
      leftLabel: INTONATION_CATEGORIES[0],
      centerLabel: INTONATION_CATEGORIES[1],
      rightLabel: INTONATION_CATEGORIES[2],
      valueMode: "percentOnly",
    }),

    metricScale({
      title: "Плавность речи",
      value: interpreted?.speech_density_percent,
      description: textual?.flight,
      activeCategory: pickActive(categorical?.flight, FLIGHT_CATEGORIES),
      leftLabel: FLIGHT_CATEGORIES[0],
      centerLabel: FLIGHT_CATEGORIES[1],
      rightLabel: FLIGHT_CATEGORIES[2],
      valueMode: "percentOnly",
    }),

    // ВАЖНО: melodicity у вас 4 уровня, а metricScale сейчас только на 3 сегмента.
    // Поэтому либо делаем 4-сегментную шкалу, либо здесь оставляем карточку без шкалы.
    // Ниже — временно оставляю шкалу по первым 3 уровням.
    metricScale({
      title: "Мелодичность",
      value: interpreted?.melodicity_percent,
      description: textual?.melodicity,
      activeCategory: pickActive(categorical?.melodicity, MELODICITY_CATEGORIES),
      leftLabel: MELODICITY_CATEGORIES[0],
      centerLabel: MELODICITY_CATEGORIES[1],
      rightLabel: MELODICITY_CATEGORIES[2],
      valueMode: "percentOnly",
    }),

    metricScale({
      title: "Уверенность",
      value: interpreted?.confidence_percent_voice,
      description: textual?.confidence,
      activeCategory: pickActive(categorical?.confidence, CONFIDENCE_CATEGORIES),
      leftLabel: CONFIDENCE_CATEGORIES[0],
      centerLabel: CONFIDENCE_CATEGORIES[1],
      rightLabel: CONFIDENCE_CATEGORIES[2],
      valueMode: "percentOnly",
    }),

    metricScale({
      title: "Вариативность (индекс Шэннона)",
      value: interpreted?.expressiveness_percent,
      description: textual?.shannon_index,
      activeCategory: pickActive(
        categorical?.shannon_variability,
        SHANNON_VARIABILITY_CATEGORIES
      ),
      leftLabel: SHANNON_VARIABILITY_CATEGORIES[0],
      centerLabel: SHANNON_VARIABILITY_CATEGORIES[1],
      rightLabel: SHANNON_VARIABILITY_CATEGORIES[2],
      valueMode: "percentOnly",
    }),

    metricScale({
      title: "Качество голоса",
      value: interpreted?.overall_voice_quality_percent,
      description: textual?.vibrationality,
      activeCategory: pickActive(
        categorical?.vibrationality,
        VIBRATIONALITY_CATEGORIES
      ),
      leftLabel: VIBRATIONALITY_CATEGORIES[0],
      centerLabel: VIBRATIONALITY_CATEGORIES[1],
      rightLabel: VIBRATIONALITY_CATEGORIES[2],
      valueMode: "percentOnly",
    }),

    // ВАЖНО: после того как мы вывели шкалы для основных метрик,
    // не нужно повторно выводить те же метрики через metricListWithDescription.
    // Иначе будет "всё в кучу" и дубли.
    ...metricListWithDescription(
      interpreted,
      speechMetricsWithoutTempo.filter(
        (k) =>
          ![
            "intonation_richness_percent",
            "speech_density_percent",
            "melodicity_percent",
            "confidence_percent_voice",
            "expressiveness_percent",
            "overall_voice_quality_percent",
          ].includes(k)
      ),
      textual,
      SPEECH_TEXTUAL_MAP
    ),

    ...metricListWithDescription(
      vibrationality,
      FIELD_ORDER.speechVibrationality,
      textual,
      SPEECH_TEXTUAL_MAP
    ),

    subsection("Категориальные уровни"),
    ...metricListWithDescription(categorical, FIELD_ORDER.categoricalLevels),
  ];
}