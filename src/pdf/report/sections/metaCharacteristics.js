// metaCharacteristics.js - 4. Мета характеристики личности

import { section, metricScale } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";
import { LABELS } from "../labels"; // если потребуется человекочитаемое название

export function metaCharacteristicsSection(data) {
  const meta = data?.meta_characteristics || {};

  // Цвет линеек можно сделать фиолетовый, либо любой другой (например "#06eadc" как у вашей "Поведения")
  const color = "#7a1cac";

  return [
    section("Мета характеристики личности"),
    ...FIELD_ORDER.metaCharacteristics.map((key) =>
      metricScale({
        titleLabel: LABELS[key] || key,
        value: meta[key],
        fillColor: color,
      }),
    ),
  ];
}
