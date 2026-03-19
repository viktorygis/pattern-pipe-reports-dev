import { section, subsection } from "../blocks";
import { metricCard } from "../blocks/metricCard";
import { FIELD_ORDER } from "../fieldOrder";
import { LABELS } from "../labels";
import { METRIC_INFO } from "../metricInfo";

export function developmentFeaturesSection(data) {
  const dev = data?.development_features || {};
  const potential = dev?.potential_assessment || {};
  const paInputs = potential?.inputs || {};
  const paScore = potential?.score_breakdown || {};
  const additional = dev?.additional_development_fields || {};
  const potPercent = typeof dev.potential_percent === "number" ? dev.potential_percent : null;
  const potScore = typeof potential.potential_score === "number" ? potential.potential_score : null;
  const potClass = potential.potential_class ?? "";
  const potInterpretation = potential.interpretation ?? "";
  const potExtraDescription = additional?.potential_percent;

  // Самооценка (массива 1-10)
  const wellbeingBlocks = FIELD_ORDER.developmentWellbeing.map(key =>
    dev.wellbeing_percent?.[key] != null
      ? metricCard({
          key,
          percentValue: dev.wellbeing_percent[key] * 10,
          showScale: true,
          description: METRIC_INFO[key],
        })
      : null
  ).filter(Boolean);

  // Входные параметры
  const paramsBlocks = FIELD_ORDER.developmentPotentialAssessmentInputs.map(key =>
    paInputs[key] != null
      ? metricCard({
          key,
          percentValue: paInputs[key],
          showScale: true,
          description: METRIC_INFO[key],
        })
      : null
  ).filter(Boolean);

  // Расклад по баллам
  const scoreBlocks = FIELD_ORDER.developmentPotentialAssessmentScoreBreakdown.map(key =>
    paScore[key] != null
      ? metricCard({
          key,
          percentValue: paScore[key],
          showScale: true,
          description: METRIC_INFO[key],
        })
      : null
  ).filter(Boolean);

  return [
    section("Особенности развития"),
    { text: METRIC_INFO.development_features_intro, style: "categoryDescription" },
    subsection("Самооценка"),
    { text: METRIC_INFO.development_self_assessment_intro, style: "subCategoryDescription" },
    ...wellbeingBlocks,
    { text: "", pageBreak: "before" },
    subsection("Потенциал"),
    potPercent !== null &&
      metricCard({
        key: "potential_percent",
        percentValue: potPercent,
        showScale: true,
        description: METRIC_INFO.potential_percent,
        interpretation: potExtraDescription,
      }),
    potScore !== null &&
      metricCard({
        key: "potential_score",
        percentValue: potScore,
        showScale: true,
        description: METRIC_INFO.potential_score,
      }),
    potClass &&
      metricCard({
        key: "potential_class",
        value:
          potClass === "high"
            ? "высокий"
            : potClass === "medium"
            ? "средний"
            : potClass === "low"
            ? "низкий"
            : potClass,
        valueStyle: "metricCategory",
        description: METRIC_INFO.potential_class,
        interpretation: potInterpretation,
      }),
    // Остальные карточки
    metricCard({
      key: "change_readiness_percent",
      value: (additional?.change_readiness_percent === "+" ? "да"
        : additional?.change_readiness_percent === "-" ? "нет" : undefined),
      valueStyle: "metricCategory",
      percentValue: dev.change_readiness_percent,
      showScale: true,
      description: METRIC_INFO.change_readiness_percent,
    }),
    metricCard({
      key: "strengths",
      description: METRIC_INFO.strengths,
      list: dev.strengths,
      listStyle: "patternListItem",
    }),
    metricCard({
      key: "focus_present",
      value: dev.focus_present ? "да" : "нет",
      valueStyle: "metricCategory",
      description: METRIC_INFO.focus_present,
    }),
    metricCard({
      key: "future_orientation",
      value: additional?.future_orientation,
      valueStyle: "metricCategory",
      description: METRIC_INFO.future_orientation,
    }),
    ...paramsBlocks,
    subsection("Расклад по баллам"),
    ...scoreBlocks,
  ].filter(Boolean);
}