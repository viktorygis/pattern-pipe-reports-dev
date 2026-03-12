// metaCharacteristics.js - 4. Мета характеристики личности

import { section, kvTable } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";

export function metaCharacteristicsSection(data) {
  const meta = data?.meta_characteristics || {};

  return [
    section("4. Мета характеристики личности"),
    kvTable(meta, FIELD_ORDER.metaCharacteristics),
  ];
}