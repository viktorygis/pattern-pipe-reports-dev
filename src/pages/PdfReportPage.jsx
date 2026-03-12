
// PdfReportPage.jsx - это React-компонент, который позволяет пользователю ввести JSON-данные отчёта по паттернам, проверить их на валидность и сгенерировать PDF-файл с помощью библиотеки pdfMake. Компонент использует функцию buildPatternReportDoc для создания структуры документа на основе введённых данных. Пользователь может скачать PDF-файл или открыть его в новом окне. Компонент также отображает ошибки JSON, если введённые данные не являются валидным JSON-форматом.
import React, { useMemo, useState } from "react";
import pdfMake from "../pdf/pdfmakeClient";
import { buildPatternReportDoc } from "../pdf/report/buildPatternReportDoc";

const sample = {
  client_passport: {
    fio: "Агафонов Егор Игоревич",
    date_session: "2025-02-15",
    age: 28,
    gender: "мужской",
    city: "Москва",
    country: "Россия",
    family_status: "холост",
    education:
      "высшее, Финансовый университет; бакалавриат и магистратура по направлению налоговый консалтинг / налоговое консультирование",
    occupation:
      "банковская сфера / закупочная деятельность / внедрение проектов; ранее — налоговый консалтинг и работа в государственной налоговой инспекции",
    position: "Автоматизированная система учета финансово-хозяйственной деятельности",
    hobbies: [
      "спорт",
      "чтение книг",
      "экстремальные виды активности",
      "изучает серфинг",
    ],
  },

  speech_analysis: {
    interpreted_metrics_percent: {
      speech_tempo_percent: 54.55,
      intonation_richness_percent: 73.24,
      melodicity_percent: 100,
      speech_density_percent: 70,
      confidence_percent_voice: 65,
      uniqueness_percent: 20,
      expressiveness_percent: 20,
      pause_fluency_percent: 65,
      overall_voice_quality_percent: 20,
      vibrationality: {
        jitter_percent: 80,
        shimmer_percent: 80,
        hnr_quality_percent: 50,
      },
    },

    interpretation: {
      categorical_levels: {
        tempo: "Средний",
        flight: "Средний",
        intonation: "Умеренно выразительная",
        melodicity: "Музыкальная",
        confidence: "Средняя",
        shannon_variability: "Низкая",
        vibrationality: "Высокая",
      },

      textual_interpretation: {
        tempo: "Темп речи нормальный, комфортный для восприятия.",
        flight: "Полётность умеренная, паузы заметны, но не мешают.",
        intonation: "Интонация умеренно насыщенная, звучит уверенно.",
        melodicity: "Речь звучит мелодично и богато.",
        confidence: "Речь умеренно уверенная, с естественными паузами",
        shannon_variability: "Выразительность речи по тону низкая (монотонная речь)",
        vibrationality:
          "Заметное дрожание — возможна напряжённость или сильная эмоциональность.",
      },

      algorithmic_basis: {
        tempo_rules: "<3 = Медленный; 3–5.5 = Средний; >5.5 = Быстрый",
        intonation_rules:
          "<30 = Монотонная; 30–50 = Умеренно выразительная; >=50 = Очень выразительная",
        melodicity_rules:
          "<100 = Монотонная; 100–200 = Слабая; 200–300 = Средняя; >=300 = Музыкальная",
        shannon_rules: "<0.4 = Низкая; 0.4–0.7 = Средняя; >=0.7 = Высокая",
        vibrationality_rules:
          "Мягкая и стабильная: jitter<0.01 & shimmer<0.03 & hnr>20; Умеренная: jitter<0.02 & shimmer<0.05; иначе Высокая",
        flight_rules:
          "Высокая: balance >= 0.75 и pauses < 100; Средняя: balance >= 0.6 и pauses < 150; Низкая: иначе",
        confidence_rules:
          "Высокая: pauses <= 80 и tempo >= 4.0; Средняя: pauses <= 150 и tempo >= 2.5; Низкая: иначе",
        uniqueness_rules: "Высокая: f0_std > 40; Низкая: f0_std <= 40",
      },
    },
  },

  patterns: {
    time_organization: {
      time_deficit_percent: 25,
      time_abundance_percent: 75,
      mono_chronicity_percent: 30,
      poly_chronicity_percent: 70,
      future_orientation_percent: 20,
      present_orientation_percent: 45,
      past_orientation_percent: 25,
      short_term_motivation_percent: 70,
      long_term_motivation_percent: 30,
    },

    behavior: {
      stability_percent: 20,
      change_orientation_percent: 80,
      being_orientation_percent: 15,
      doing_orientation_percent: 85,
      individualism_percent: 30,
      collectivism_percent: 70,
      competition_percent: 65,
      cooperation_percent: 35,
      control_percent: 50,
      harmony_percent: 25,
      acceptance_percent: 25,
      protect_boundaries: 45,
      share_resources: 55,
    },

    communication: {
      high_context_percent: 75,
      low_context_percent: 25,
      directness_percent: 25,
      indirectness_percent: 75,
      emotionality_percent: 30,
      neutrality_percent: 60,
      formality_percent: 60,
      informality_percent: 40,
    },

    thinking: {
      deductive_percent: 55,
      inductive_percent: 45,
      analytical_percent: 70,
      systemic_percent: 30,
      usefulness_percent: 35,
      pleasure_seeking_percent: 65,
      reflexivity_percent: 85,
      impulsivity_percent: 15,
    },

    reaction_type: {
      reactivity_percent: 35,
      monoactivity_percent: 20,
      multiactivity_percent: 45,
    },

    pattern_dynamics: {
      transition_smoothness_percent: 50,
      topic_switching_percent: 50,
      dominant_patterns: [
        "полихронность",
        "мультиактивность",
        "краткосрочная стратегия",
        "аналитичность",
        "рефлексивность",
        "непрямая коммуникация",
      ],
      outlier_patterns: [
        "монохронность",
        "импульсивность",
        "прямая коммуникация",
        "стабильность",
      ],
    },
  },

  meta_characteristics: {
    confidence_percent: 62,
    interest_in_life_percent: 90,
    western_orientation_percent: 60,
    eastern_orientation_percent: 40,
    responsibility_percent: 40,
    eastern_orientation: 60,
  },

  development_features: {
    wellbeing_percent: {
      clarity_of_mind: 7,
      love_for_life: 9,
      self_acceptance: 8,
      emotional_stability: 5,
      energy_level: 3,
      inner_wellbeing: 6,
      passionate_commitment: 5,
    },
    potential_percent: 50,
    change_readiness_percent: 60,
    strengths: ["гибкость"],
    focus_present: false,
    potential_assessment: {
      inputs: {
        ambition_level: 50,
        confidence_level: 50,
        planning_horizon_months: 6,
        luckiness_ratio: 0.5,
      },
      score_breakdown: {
        ambition_points: 5,
        confidence_points: 5,
        planning_horizon_points: 3,
        luckiness_points: 5,
        cluster_points: 5,
        total_points: 23,
      },
      potential_score: 46,
      potential_class: "medium",
      interpretation:
        "Потенциал выражен на среднем уровне: у человека есть ресурс для развития и продвижения вперёд, однако текущие показатели указывают скорее на сбалансированную, умеренную траекторию роста без ярко выраженного рывка.",
      algorithmic_basis: {
        scoring_rules:
          "Входы (0–100) переводятся в 0–10 баллов делением на 10; горизонт планирования: 2 месяца = 1 балл (макс 10); удачливость: ratio*10; +5 за кластер.",
        thresholds: {
          low: "<40",
          medium: "40–66",
          high: ">=67",
        },
        cluster_meaning: {
          balanced_growth:
            "сбалансированный рост без перекоса в риск/осторожность",
        },
      },
    },
    additional_development_fields: {
      potential_percent: "Амбиции значительно больше возможностей",
      change_readiness_percent: "+",
      future_orientation: "прошлое",
    },
  },
};

function sanitizeFileName(value) {
  return String(value || "client").replace(/[\\/:*?"<>|]/g, "_");
}

export default function PdfReportPage() {
  const [raw, setRaw] = useState(JSON.stringify(sample, null, 2));

  const parsed = useMemo(() => {
    try {
      return { ok: true, data: JSON.parse(raw) };
    } catch (e) {
      return { ok: false, error: e?.message || "JSON parse error" };
    }
  }, [raw]);

  const download = () => {
    if (!parsed.ok) return;
    const fio = sanitizeFileName(parsed.data?.client_passport?.fio);
    const doc = buildPatternReportDoc(parsed.data);
    pdfMake.createPdf(doc).download(`pattern-report-${fio}.pdf`);
  };

  const openPdf = () => {
    if (!parsed.ok) return;
    const doc = buildPatternReportDoc(parsed.data);
    pdfMake.createPdf(doc).open();
  };

  return (
    <div>
      <h1>PDF‑отчёт по паттернам</h1>

      <textarea
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        rows={18}
        style={{ width: "100%", fontFamily: "monospace", fontSize: 12 }}
      />

      {!parsed.ok && (
        <div style={{ color: "crimson", marginTop: 8 }}>
          Ошибка JSON: {parsed.error}
        </div>
      )}

      <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
        <button onClick={download} disabled={!parsed.ok}>
          Скачать PDF
        </button>
        <button onClick={openPdf} disabled={!parsed.ok}>
          Открыть PDF
        </button>
      </div>
    </div>
  );
}