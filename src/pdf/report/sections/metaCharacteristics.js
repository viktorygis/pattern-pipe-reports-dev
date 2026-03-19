import { section } from "../blocks";
import { metricCard } from "../blocks/metricCard";
import { METRIC_INFO } from "../metricInfo";

function renderOrientation(meta) {
  const west = Number(meta.western_orientation_percent) || 0;
  const east = Number(meta.eastern_orientation_percent) || 0;
  let mainType = "";
  if (west > east) mainType = "Западная";
  else if (east > west) mainType = "Восточная";
  else mainType = "Сочетанная (нет ярко выраженного преобладания)";
  return [
    metricCard({
      label: "Ориентация",
      value: mainType,
      valueStyle: "metricCategory",
      description: METRIC_INFO.orientation,
    }),
    metricCard({
      key: "western_orientation_percent",
      percentValue: west,
      showScale: true,
      description: METRIC_INFO.western_orientation_percent,
    }),
    metricCard({
      key: "eastern_orientation_percent",
      percentValue: east,
      showScale: true,
      description: METRIC_INFO.eastern_orientation_percent,
    }),
  ];
}

export function metaCharacteristicsSection(data) {
  const meta = data?.meta_characteristics || {};

  return [
    section("Мета характеристики личности"),
    { text: METRIC_INFO.meta_characteristics_intro, style: "subCategoryDescription" },
    metricCard({
      key: "confidence_percent",
      percentValue: meta.confidence_percent,
      showScale: true,
      description: METRIC_INFO.confidence_percent,
    }),
    metricCard({
      key: "interest_in_life_percent",
      percentValue: meta.interest_in_life_percent,
      showScale: true,
      description: METRIC_INFO.interest_in_life_percent,
    }),
    metricCard({
      key: "responsibility_percent",
      percentValue: meta.responsibility_percent,
      showScale: true,
      description: METRIC_INFO.responsibility_percent,
    }),
    ...renderOrientation(meta),
  ].filter(Boolean);
}