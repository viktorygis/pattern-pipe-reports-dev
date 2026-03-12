//validateProfile.js - это функция, которая принимает объект данных и проверяет его на соответствие определенной схеме. Она использует библиотеку Ajv для валидации данных на основе схемы, которая описана в файле pattern-report.schema.json. Функция возвращает объект с полем ok, которое указывает, прошла ли валидация успешно, и поле errors, которое содержит массив ошибок валидации, если они есть.
import Ajv from "ajv";
import schema from "./pattern-report.schema.json";

const ajv = new Ajv({ allErrors: true, strict: false });
const validate = ajv.compile(schema);

export function validateProfile(data) {
  const ok = validate(data);
  return { ok: !!ok, errors: validate.errors || [] };
}