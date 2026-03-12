// labels.js - для вывода заголовков полей в  PDF-отчёте

export const LABELS = {
  // 1. client_passport
  fio: "Фамилия и Имя",
  age: "Возраст",
  gender: "Пол",
  city: "Город",
  country: "Страна",
  family_status: "Семейный статус",
  education: "Образование",
  occupation: "Сфера деятельности / занятость",
  position: "Должность",
  hobbies: "Интересы / хобби",

  // 2.1 interpreted_metrics_percent
  speech_tempo_percent: "Темп речи",
  intonation_richness_percent: "Насыщенность интонации",
  melodicity_percent: "Мелодичность",
  speech_density_percent: "Плотность речи",
  confidence_percent_voice: "Уверенность речи",
  uniqueness_percent: "Уникальность звучания",
  expressiveness_percent: "Выразительность",
  pause_fluency_percent: "Плавность / связанность",
  overall_voice_quality_percent: "Качество голоса",

  // 2.1.1 vibrationality
  jitter_percent: " Показатель Jitter",
  shimmer_percent: "Показатель Shimmer",
  hnr_quality_percent: "Показатель HNR качество",

  // 2.2 categorical_levels / textual_interpretation
  tempo: "Темп",
  flight: "Полётность",
  intonation: "Интонация",
  melodicity: "Мелодичность",
  confidence: "Уверенность",
  shannon_variability: "Вариативность (Шэннон)",
  vibrationality: "Вибрационность",

  // 2.2.3 algorithmic_basis
  tempo_rules: "Правила: темп",
  flight_rules: "Правила: полётность",
  intonation_rules: "Правила: интонация",
  melodicity_rules: "Правила: мелодичность",
  confidence_rules: "Правила: уверенность",
  shannon_rules: "Правила: индекс Шэннона",
  vibrationality_rules: "Правила: вибрационность",
  uniqueness_rules: "Правила: уникальность",

  // 3.1 time_organization
  time_deficit_percent: "Дефицит времени",
  time_abundance_percent: "Избыток времени",
  mono_chronicity_percent: "Монохронность",
  poly_chronicity_percent: "Полихронность",
  future_orientation_percent: "Ориентация на будущее",
  present_orientation_percent: "Ориентация на настоящее",
  past_orientation_percent: "Ориентация на прошлое",
  short_term_motivation_percent: "Краткосрочная мотивация",
  long_term_motivation_percent: "Долгосрочная мотивация",

  // 3.2 behavior
  stability_percent: "Стабильность",
  change_orientation_percent: "Открытость к изменениям",
  being_orientation_percent: "Быть (процесс важнее результата)",
  doing_orientation_percent: "Делать (результат важнее процесса)",
  individualism_percent: "Индивидуализм",
  collectivism_percent: "Коллективизм",
  competition_percent: "Конкуренция",
  cooperation_percent: "Сотрудничество",
  control_percent: "Контроль",
  harmony_percent: "Гармония",
  acceptance_percent: "Принятие",
  protect_boundaries: "Защита границ",
  share_resources: "Обмен ресурсами",

  // 3.3 communication
  high_context_percent: "Высококонтекстность",
  low_context_percent: "Низкоконтекстность",
  directness_percent: "Прямота",
  indirectness_percent: "Непрямота",
  emotionality_percent: "Эмоциональность",
  neutrality_percent: "Нейтральность",
  formality_percent: "Формальность",
  informality_percent: "Неформальность",

  // 3.4 thinking
  deductive_percent: "Дедуктивность",
  inductive_percent: "Индуктивность",
  analytical_percent: "Аналитичность",
  systemic_percent: "Системность",
  usefulness_percent: "Фокус на пользе / практичности",
  pleasure_seeking_percent: "Фокус на удовольствии / интересах",
  reflexivity_percent: "Рефлексивность",
  impulsivity_percent: "Импульсивность",

  // 3.5 reaction_type
  reactivity_percent: "Реактивность",
  monoactivity_percent: "Моноактивность",
  multiactivity_percent: "Мультиактивность",

  // 3.6 pattern_dynamics
  transition_smoothness_percent: "Плавность переходов",
  topic_switching_percent: "Переключаемость тем",
  dominant_patterns: "Доминирующие паттерны",
  outlier_patterns: "Выпадающие паттерны",

  // 4. meta_characteristics
  confidence_percent: "Уверенность",
  interest_in_life_percent: "Интерес к жизни",
  western_orientation_percent: "Западная ориентация",
  eastern_orientation_percent: "Восточная ориентация",
  responsibility_percent: "Ответственность",
  eastern_orientation: "Восточная ориентация (доп.)",

  // 5.1 wellbeing_percent
  clarity_of_mind: "Ясность ума",
  love_for_life: "Любовь к жизни",
  self_acceptance: "Самопринятие",
  emotional_stability: "Эмоциональная стабильность",
  energy_level: "Уровень энергии",
  inner_wellbeing: "Внутреннее благополучие",
  passionate_commitment: "Страстная вовлечённость",

  // 5.2 верхний уровень development_features
  potential_percent: "Потенциал",
  change_readiness_percent: "Готовность к изменениям",
  strengths: "Сильные стороны",
  focus_present: "Фокус на настоящем",

  // 5.3 potential_assessment
  potential_score: "Итоговый балл потенциала",
  potential_class: "Класс потенциала",
  interpretation: "Интерпретация",

  // 5.3.1 potential_assessment.inputs
  ambition_level: "Уровень амбиций",
  confidence_level: "Уровень уверенности",
  planning_horizon_months: "Горизонт планирования (мес.)",
  luckiness_ratio: "Коэффициент удачливости",

  // 5.3.2 potential_assessment.score_breakdown
  ambition_points: "Баллы за амбиции",
  confidence_points: "Баллы за уверенность",
  planning_horizon_points: "Баллы за горизонт планирования",
  luckiness_points: "Баллы за удачливость",
  cluster_points: "Баллы за кластер",
  total_points: "Итоговые баллы",

  // 5.3.3 potential_assessment.algorithmic_basis
  scoring_rules: "Правила расчёта",
  thresholds: "Пороговые значения",
  cluster_meaning: "Смысл кластера",

  // 5.4 additional_development_fields
  future_orientation: "Ориентация во времени",
};