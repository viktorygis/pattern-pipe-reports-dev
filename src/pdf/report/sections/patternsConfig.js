export const PATTERN_TYPES = [
  {
    title: "Паттерны ориентации во времени",
    groups: [
      {
        title: "Дефицит времени / Изобилие времени",
        items: [
          { key: "time_deficit_percent", name: "Дефицит времени" },
          { key: "time_abundance_percent", name: "Изобилие времени" },
        ],
      },
      {
        title: "Монохронность / Полихронность",
        items: [
          { key: "mono_chronicity_percent", name: "Монохронность" },
          { key: "poly_chronicity_percent", name: "Полихронность" },
        ],
      },
      {
        title: "Прошлое / Настоящее / Будущее",
        items: [
          { key: "past_orientation_percent", name: "Прошлое" },
          { key: "present_orientation_percent", name: "Настоящее" },
          { key: "future_orientation_percent", name: "Будущее" },
        ],
      },
      {
        title: "Краткосрочная / Долгосрочная мотивация",
        items: [
          { key: "short_term_motivation_percent", name: "Краткосрочная мотивация" },
          { key: "long_term_motivation_percent", name: "Долгосрочная мотивация" },
        ],
      },
    ],
  },

  {
    title: "Паттерны поведения",
    groups: [
      {
        title: "Контроль / Гармония / Принятие",
        items: [
          { key: "control_percent", name: "Контроль" },
          { key: "harmony_percent", name: "Гармония" },
          { key: "acceptance_percent", name: "Принятие" },
        ],
      },
      {
        title: "Защищать границы / Делиться ресурсами",
        items: [
          { key: "protect_boundaries", name: "Защищать границы" },
          { key: "share_resources", name: "Делиться ресурсами" },
        ],
      },
      {
        title: "Быть / Делать",
        items: [
          { key: "being_orientation_percent", name: "Быть" },
          { key: "doing_orientation_percent", name: "Делать" },
        ],
      },
      {
        title: "Индивидуализм / Коллективизм",
        items: [
          { key: "individualism_percent", name: "Индивидуализм" },
          { key: "collectivism_percent", name: "Коллективизм" },
        ],
      },
      {
        title: "Стабильность / Изменения",
        items: [
          { key: "stability_percent", name: "Стабильность" },
          { key: "change_orientation_percent", name: "Изменени��" },
        ],
      },
      {
        title: "Конкуренция / Сотрудничество",
        items: [
          { key: "competition_percent", name: "Конкуренция" },
          { key: "cooperation_percent", name: "Сотрудничество" },
        ],
      },
    ],
  },

  {
    title: "Паттерны коммуникации",
    groups: [
      {
        title: "Высокий контекст / Низкий контекст",
        items: [
          { key: "high_context_percent", name: "Высокий контекст" },
          { key: "low_context_percent", name: "Низкий контекст" },
        ],
      },
      {
        title: "Прямая / Непрямая коммуникация",
        items: [
          { key: "directness_percent", name: "Прямая коммуникация" },
          { key: "indirectness_percent", name: "Непрямая коммуникация" },
        ],
      },
      {
        title: "Эмоциональность / Нейтральность",
        items: [
          { key: "emotionality_percent", name: "Эмоциональная коммуникация" },
          { key: "neutrality_percent", name: "Нейтральная коммуникация" },
        ],
      },
      {
        title: "Формальность / Неформальность",
        items: [
          { key: "formality_percent", name: "Формальная коммуникация" },
          { key: "informality_percent", name: "Неформальная коммуникация" },
        ],
      },
    ],
  },

  {
    title: "Паттерны мышления",
    groups: [
      {
        title: "Дедуктивное / Индуктивное мышление",
        items: [
          { key: "deductive_percent", name: "Дедуктивное мышление" },
          { key: "inductive_percent", name: "Индуктивное мышление" },
        ],
      },
      {
        title: "Аналитичное / Системное мышление",
        items: [
          { key: "analytical_percent", name: "Аналитичное мышление" },
          { key: "systemic_percent", name: "Системное мышление" },
        ],
      },
      {
        title: "Полезависимость / Поленезависимость",
        items: [
          { key: "usefulness_percent", name: "Полезависимость" },
          { key: "pleasure_seeking_percent", name: "Поленезависимость" },
        ],
      },
      {
        title: "Рефлексивность / Импульсивность",
        items: [
          { key: "reflexivity_percent", name: "Рефлексивность" },
          { key: "impulsivity_percent", name: "Импульсивность" },
        ],
      },
    ],
  },
];
