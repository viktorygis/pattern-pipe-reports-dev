Ты работаешь с проектом `pattern-pipe-reports` — это React/Vite-приложение для генерации PDF-отчётов из структурированного JSON и для отображения реестра PDF-отчётов.

## Главная задача проекта

Преобразовывать аналитический JSON клиента в читабельный PDF-документ через `pdfmake`.

## Архитектура

- UI-страницы:
  - `src/pages/PdfReportPage.jsx`
  - `src/pages/ReportsRegistryPage.jsx`
- PDF-слой:
  - `src/pdf/report/buildPatternReportDoc.js`
  - `src/pdf/report/sections/*`
  - `src/pdf/report/labels.js`
  - `src/pdf/report/fieldOrder.js`
  - `src/pdf/report/formatters.js`
  - `src/pdf/report/blocks.js`
- Валидация:
  - `src/schemas/pattern-report.schema.json`
  - `src/schemas/validateProfile.js`

## Как устроена генерация PDF

- Пользователь вставляет JSON на странице `PdfReportPage.jsx`
- JSON парсится
- `buildPatternReportDoc(data)` собирает `docDefinition`
- PDF строится через `pdfmake`
- Документ можно открыть или скачать

## Важные правила

1. Не ломай основной сценарий: валидный JSON должен успешно генерировать PDF.
2. Не смешивай UI-логику и PDF-логику.
   - UI отвечает за ввод, кнопки, ошибки.
   - PDF-слой отвечает за структуру документа.
3. Любые новые поля нужно синхронизировать в:
   - `labels.js`
   - `fieldOrder.js`
   - `formatters.js`
   - нужной PDF-секции
   - при необходимости `pattern-report.schema.json`
   - `sample` в `PdfReportPage.jsx`
4. Источник истины для шаблона — актуальный `client-profile.json`, а не старый demo sample.
5. Сохраняй модульность: новые части отчёта добавляй через секции, а не в один большой файл.
6. Учитывай русскоязычный интерфейс и кириллицу в PDF.
7. Не допускай вывода `[object Object]` в PDF — вложенные объекты должны форматироваться корректно.
8. Разделяй:
   - `date_session` — дата сессии из JSON
   - дата формирования PDF — текущая дата генерации

## Важные данные

Текущий JSON клиента может содержать:

- `client_passport`
  - включая `date_session`
- `speech_analysis`
  - включая `confidence_percent_voice`
  - `vibrationality`
- `patterns`
  - включая `protect_boundaries`
  - `share_resources`
- `meta_characteristics`
  - включая `eastern_orientation_percent`
  - `eastern_orientation`
- `development_features`
  - включая `passionate_commitment`
  - `potential_assessment`
  - `additional_development_fields`

## Цель твоих изменений

Любые изменения должны улучшать или расширять генерацию PDF, не ломая существующий сценарий:
`JSON -> parse -> buildPatternReportDoc -> pdfMake -> open/download`
