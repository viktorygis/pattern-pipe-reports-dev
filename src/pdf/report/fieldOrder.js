// fieldOrder.js

export const FIELD_ORDER = {
  // 1. client_passport
  clientPassport: [
    "fio",
    "age",
    /* "gender",
    "city",
    "country",
    "family_status",
    "education",
    "occupation",
    "position",
    "hobbies",*/
  ],

  // 2. speech_analysis

  // 2.1 interpreted_metrics_percent
  speechMetricsPercent: [
    "speech_tempo_percent",
    "intonation_richness_percent",
    "melodicity_percent",
    "speech_density_percent",
    "confidence_percent_voice",
    "uniqueness_percent",
    "expressiveness_percent",
    "pause_fluency_percent",
    "overall_voice_quality_percent",
  ],

  // 2.1.1 vibrationality
  speechVibrationality: [
    "jitter_percent",
    "shimmer_percent",
    "hnr_quality_percent",
  ],

  // 2.2 interpretation

  // 2.2.1 categorical_levels
  categoricalLevels: [
    "tempo",
    "flight",
    "intonation",
    "melodicity",
    "confidence",
    "shannon_variability",
    "vibrationality",
  ],

  // 2.2.2 textual_interpretation
  textualInterpretation: [
    "tempo",
    "flight",
    "intonation",
    "melodicity",
    "confidence",
    "shannon_variability",
    "vibrationality",
  ],

  // 2.2.3 algorithmic_basis
  algorithmicBasis: [
    "tempo_rules",
    "flight_rules",
    "intonation_rules",
    "melodicity_rules",
    "confidence_rules",
    "shannon_rules",
    "vibrationality_rules",
    "uniqueness_rules",
  ],

  // 3. patterns

  // 3.1 time_organization
  patternsTimeOrganization: [
    "time_deficit_percent",
    "time_abundance_percent",
    "mono_chronicity_percent",
    "poly_chronicity_percent",
    "future_orientation_percent",
    "present_orientation_percent",
    "past_orientation_percent",
    "short_term_motivation_percent",
    "long_term_motivation_percent",
  ],

  // 3.2 behavior
  patternsBehavior: [
    "stability_percent",
    "change_orientation_percent",
    "being_orientation_percent",
    "doing_orientation_percent",
    "individualism_percent",
    "collectivism_percent",
    "competition_percent",
    "cooperation_percent",
    "control_percent",
    "harmony_percent",
    "acceptance_percent",
    "protect_boundaries",
    "share_resources",
  ],

  // 3.3 communication
  patternsCommunication: [
    "high_context_percent",
    "low_context_percent",
    "directness_percent",
    "indirectness_percent",
    "emotionality_percent",
    "neutrality_percent",
    "formality_percent",
    "informality_percent",
  ],

  // 3.4 thinking
  patternsThinking: [
    "deductive_percent",
    "inductive_percent",
    "analytical_percent",
    "systemic_percent",
    "usefulness_percent",
    "pleasure_seeking_percent",
    "reflexivity_percent",
    "impulsivity_percent",
  ],

  // 3.5 reaction_type
  patternsReactionType: [
    "reactivity_percent",
    "monoactivity_percent",
    "multiactivity_percent",
  ],

  // 3.6 pattern_dynamics
  patternsPatternDynamics: [
    "transition_smoothness_percent",
    "topic_switching_percent",
    "dominant_patterns",
    "outlier_patterns",
  ],

  // 4. meta_characteristics
  metaCharacteristics: [
    "confidence_percent",
    "interest_in_life_percent",
    "western_orientation_percent",
    "eastern_orientation_percent",
    "responsibility_percent",
    "eastern_orientation",
  ],

  // 5. development_features

  // 5.1 wellbeing_percent
  developmentWellbeing: [
    "clarity_of_mind",
    "love_for_life",
    "self_acceptance",
    "emotional_stability",
    "energy_level",
    "inner_wellbeing",
    "passionate_commitment",
  ],

  // 5.2 верхний уровень development_features
  developmentMain: [
    "potential_percent",
    "change_readiness_percent",
    "strengths",
    "focus_present",
  ],

  // 5.3 potential_assessment
  developmentPotentialAssessment: [
    "potential_score",
    "potential_class",
    "interpretation",
  ],

  // 5.3.1 potential_assessment.inputs
  developmentPotentialAssessmentInputs: [
    "ambition_level",
    "confidence_level",
    "planning_horizon_months",
    "luckiness_ratio",
  ],

  // 5.3.2 potential_assessment.score_breakdown
  developmentPotentialAssessmentScoreBreakdown: [
    "ambition_points",
    "confidence_points",
    "planning_horizon_points",
    "luckiness_points",
    "cluster_points",
    "total_points",
  ],

  // 5.3.3 potential_assessment.algorithmic_basis
  developmentPotentialAssessmentAlgoBasis: [
    "scoring_rules",
    "thresholds",
    "cluster_meaning",
  ],

  // 5.4 additional_development_fields
  additionalDevelopmentFields: [
    "potential_percent",
    "change_readiness_percent",
    "future_orientation",
  ],
};