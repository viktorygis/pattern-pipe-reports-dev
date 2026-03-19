import { section } from "../blocks";
import { metricCard } from "../blocks/metricCard";
import { LABELS } from "../labels";
import { METRIC_INFO } from "../metricInfo";

export function speechAnalysisSection(data) {
  const speech = data?.speech_analysis || {};
  const interpreted = speech?.interpreted_metrics_percent || {};
  const vibr = interpreted?.vibrationality || {};
  const interpretation = speech?.interpretation || {};
  const categorical = interpretation?.categorical_levels || {};
  const textual = interpretation?.textual_interpretation || {};

  return [
    section("Речевой анализ"),
    metricCard({
      key: "speech_tempo_percent",
      category: categorical.tempo,
      percentValue: interpreted.speech_tempo_percent,
      showScale: true,
      description: METRIC_INFO.speech_tempo_percent,
      interpretation: textual.tempo,
    }),
    metricCard({
      key: "intonation_richness_percent",
      category: categorical.intonation,
      percentValue: interpreted.intonation_richness_percent,
      showScale: true,
      description: METRIC_INFO.intonation_richness_percent,
      interpretation: textual.intonation,
    }),
    metricCard({
      key: "melodicity_percent",
      category: categorical.melodicity,
      percentValue: interpreted.melodicity_percent,
      showScale: true,
      description: METRIC_INFO.melodicity_percent,
      interpretation: textual.melodicity,
    }),
    metricCard({
      key: "confidence_percent_voice",
      category: categorical.confidence,
      percentValue: interpreted.confidence_percent_voice,
      showScale: true,
      description: METRIC_INFO.confidence_percent_voice,
      interpretation: textual.confidence,
    }),
    metricCard({
      key: "speech_density_percent",
      percentValue: interpreted.speech_density_percent,
      showScale: true,
      description: METRIC_INFO.speech_density_percent,
    }),
    metricCard({
      key: "uniqueness_percent",
      percentValue: interpreted.uniqueness_percent,
      showScale: true,
      description: METRIC_INFO.uniqueness_percent,
    }),
    metricCard({
      key: "expressiveness_percent",
      percentValue: interpreted.expressiveness_percent,
      showScale: true,
      description: METRIC_INFO.expressiveness_percent,
    }),
    metricCard({
      key: "pause_fluency_percent",
      percentValue: interpreted.pause_fluency_percent,
      showScale: true,
      description: METRIC_INFO.pause_fluency_percent,
    }),
    // Категориальные карточки-трактовки
    metricCard({
      key: "flight",
      value: categorical.flight,
      valueStyle: "metricCategory",
      description: METRIC_INFO.flight,
      interpretation: textual.flight,
    }),
    metricCard({
      key: "shannon_variability",
      value: categorical.shannon_variability,
      valueStyle: "metricCategory",
      description: METRIC_INFO.shannon_variability,
      interpretation: textual.shannon_variability,
    }),
    metricCard({
      key: "vibrationality",
      value: categorical.vibrationality,
      valueStyle: "metricCategory",
      description: METRIC_INFO.vibrationality,
      interpretation: textual.vibrationality,
    }),
    // Jitter, Shimmer, HNR
    metricCard({
      key: "jitter_percent",
      percentValue: vibr.jitter_percent,
      showScale: true,
      description: METRIC_INFO.jitter_percent,
    }),
    metricCard({
      key: "shimmer_percent",
      percentValue: vibr.shimmer_percent,
      showScale: true,
      description: METRIC_INFO.shimmer_percent,
    }),
    metricCard({
      key: "hnr_quality_percent",
      percentValue: vibr.hnr_quality_percent,
      showScale: true,
      description: METRIC_INFO.hnr_quality_percent,
    }),
    metricCard({
      key: "overall_voice_quality_percent",
      percentValue: interpreted.overall_voice_quality_percent,
      showScale: true,
      description: METRIC_INFO.overall_voice_quality_percent,
    }),
  ].filter(Boolean);
}
