
// patterns.js - 3. Паттерны
import { section, subsection, kvTable } from "../blocks";
import { FIELD_ORDER } from "../fieldOrder";

export function patternsSection(data) {
  const patterns = data?.patterns || {};

  const timeOrg = patterns?.time_organization || {};
  const behavior = patterns?.behavior || {};
  const communication = patterns?.communication || {};
  const thinking = patterns?.thinking || {};
  const reactionType = patterns?.reaction_type || {};
  const patternDynamics = patterns?.pattern_dynamics || {};

  return [
    section("3. Паттерны"),

    subsection("3.1 Паттерны ориентации во времени"),
    kvTable(timeOrg, FIELD_ORDER.patternsTimeOrganization),

    subsection("3.2 Паттерны поведения"),
    kvTable(behavior, FIELD_ORDER.patternsBehavior),

    subsection("3.3 Паттерны коммуникации"),
    kvTable(communication, FIELD_ORDER.patternsCommunication),

    subsection("3.4 Паттерны мышления"),
    kvTable(thinking, FIELD_ORDER.patternsThinking),

    subsection("3.5 Тип реагирования"),
    kvTable(reactionType, FIELD_ORDER.patternsReactionType),

    subsection("3.6 Динамика паттернов"),
    kvTable(patternDynamics, FIELD_ORDER.patternsPatternDynamics),
  ];
}