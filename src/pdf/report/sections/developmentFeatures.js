//developmentFeatures.js -5. Особенности развития

import { section, subsection, kvTable } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";

export function developmentFeaturesSection(data) {
  const dev = data?.development_features || {};
  const wellbeing = dev?.wellbeing_percent || {};

  const potentialAssessment = dev?.potential_assessment || {};
  const paInputs = potentialAssessment?.inputs || {};
  const paScore = potentialAssessment?.score_breakdown || {};
  const paAlgo = potentialAssessment?.algorithmic_basis || {};
  const additionalFields = dev?.additional_development_fields || {};

  return [
    section("5. Особенности развития"),

    subsection("5.1 Самооценка"),
    kvTable(wellbeing, FIELD_ORDER.developmentWellbeing),

    subsection("5.2 Потенциал"),
    kvTable(dev, FIELD_ORDER.developmentMain),

    subsection("5.3 Оценка потенциала"),
    kvTable(potentialAssessment, FIELD_ORDER.developmentPotentialAssessment),

    subsection("5.3.1 Входные параметры"),
    kvTable(paInputs, FIELD_ORDER.developmentPotentialAssessmentInputs),

    subsection("5.3.2 Расклад по баллам"),
    kvTable(paScore, FIELD_ORDER.developmentPotentialAssessmentScoreBreakdown),

    subsection("5.3.3 Алгоритмическая база"),
    kvTable(paAlgo, FIELD_ORDER.developmentPotentialAssessmentAlgoBasis),

    subsection("5.4 Дополнительные поля развития"),
    kvTable(additionalFields, FIELD_ORDER.additionalDevelopmentFields),
  ];
}
