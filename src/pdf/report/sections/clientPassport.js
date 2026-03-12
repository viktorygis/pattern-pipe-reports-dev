// clientPassport.js - 1. Паспорт клиента

import { section, kvTable } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";

export function clientPassportSection(data) {
  const cp = data?.client_passport || {};

  return [
    section("1. Паспорт клиента"),
    kvTable(cp, FIELD_ORDER.clientPassport),
  ];
}