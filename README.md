# ИИ в разработке 1С

*A public guide in Russian on AI in 1C:Enterprise development. CI checks its links, downloads and examples, and one of its business rules is written and tested in the 1C language. [English summary](#in-english).*

[![CI](https://github.com/apolenkov/onec-ai-guide/actions/workflows/ci.yml/badge.svg)](https://github.com/apolenkov/onec-ai-guide/actions/workflows/ci.yml)

Открытое руководство для команд 1С: где ИИ помогает на пути задачи от заявки до сопровождения, как выбрать инструмент при ограничениях на данные и как проверить результат. Темы: 1С:Напарник, EDT и Конфигуратор, хранилище и Git, BSL Language Server, YAxUnit и Vanessa Automation, выпуск и восстановление базы, метрики.

**Сайт:** [https://apolenkov.github.io/onec-ai-guide/](https://apolenkov.github.io/onec-ai-guide/)

## Пример: заказ без адреса доставки

**Запрос.** Менеджер просит предупреждать о пустом адресе доставки при проведении заказа.

**Решение.** Заказчик выбирает правило: предупредить менеджера, но не запрещать проведение. Аналитик записывает, что заказ без адреса проводится после подтверждения.

**Ожидаемый результат.**

| Адрес | Действие менеджера | Что делает 1С |
|---|---|---|
| Заполнен | Провести | Проводит заказ без предупреждения |
| Пустой | Провести | Предупреждает и ждет ответа |
| Пустой | Провести, затем подтвердить | Проводит заказ |
| Пустой | Провести, затем отменить | Заказ остается непроведенным, новых движений нет |
| Любой | Записать черновик | Сохраняет черновик без предупреждения |

Если ИИ предложит запретить проведение без адреса, это покажет строка «Пустой, провести, затем подтвердить»: заказ останется непроведенным. Строки таблицы повторены в [`examples/order-address/cases.json`](examples/order-address/cases.json), модульный тест сверяет файл с README. С этими строками работают два теста:

- правило на языке 1С в [`examples/order-address/`](examples/order-address/): CI выполняет его тест в OneScript, который проверяет ответ функции в каждой строке, кроме отмены (ее решает форма), и проверяет код в BSL Language Server;
- учебный пример на [странице практики](https://apolenkov.github.io/onec-ai-guide/practice.html#experience): тест `tests/e2e/order-example.spec.mjs` в Playwright проверяет, что у каждой строки есть сценарий на странице. Текст результата на странице задан в тесте отдельно и с таблицей не сверяется.

![Карта разработки 1С с ИИ и пример проверки заказа без адреса](docs/media/demo.gif)

## С чего начать

- [Карта этапов разработки](https://apolenkov.github.io/onec-ai-guide/journey.html): семь этапов от требований до сопровождения.
- [Как выбрать подход](https://apolenkov.github.io/onec-ai-guide/docs/decision.html): какие сведения собрать и как сравнить варианты.
- [Как организовать разработку 1С с ИИ](https://apolenkov.github.io/onec-ai-guide/docs/team-patterns.html): хранилище или Git, ревью, проверки.
- [Кейсы и ограничения](https://apolenkov.github.io/onec-ai-guide/docs/evidence.html): опубликованные замеры и чем они ограничены.

## In English

A public guide, in Russian, for teams that build on 1C:Enterprise. It maps where AI assistants help across the delivery lifecycle (requirements, design, code, review, tests, delivery, support), how to choose a tool when source code and data access are restricted, and how to measure the result. The site is static HTML published with GitHub Pages. Every pull request runs script lint, HTML validation, unit tests of the checks, internal link and anchor checks, a comparison of each PDF with the full text of its HTML and of DOCX and PPTX with listed dated facts, and Playwright scenarios for the interactive order example and navigation. The order rule is also written in the 1C language in `examples/order-address/`: CI runs its test with OneScript and checks the code with BSL Language Server. The author chooses topics and sources, writes requirements in OpenSpec and approves the plan. AI agents (Claude Code and Codex) draft changes, checks and tests; under REVIEW.md, a separate reviewer in a fresh session, not the author, reviews each change. Since PR #17, CI runs on every pull request and agent commits carry a `Co-Authored-By` trailer.

## Проверить локально

Нужны Node.js 26, а для сверки скачиваемых файлов еще `pdftotext` (poppler) и `unzip`.

```sh
npm ci
npx playwright install chromium
npm run serve   # сайт на http://127.0.0.1:4173/
npm run check   # линтер, ссылки, скачиваемые файлы, сценарии в браузере
```

## Устройство репозитория

```text
index.html, journey.html, practice.html   главная, карта этапов, практика
docs/<глава>.html, <глава>-02.html         главы; -02 и -03 — следующие части той же главы
docs/*.pdf, docs/*.docx, training/          скачиваемые версии и презентация
templates/                                  карточка задачи и журнал измерений с синтетической строкой
*.js, *.css                                 сценарии и стили страниц без зависимостей и сборки
examples/order-address/                     правило заказа на языке 1С и его тест
scripts/                                    локальный сервер, проверка ссылок и скачиваемых файлов
tests/unit/, tests/e2e/                     тесты проверок и сценарии Playwright
openspec/                                   требования к изданию и принятые изменения
```

Как вносить правки: [CONTRIBUTING.md](CONTRIBUTING.md). Сообщить об уязвимости: [SECURITY.md](SECURITY.md).

## Как сделан проект

Автор ведет издание: выбирает темы и источники, записывает требования в OpenSpec (каталог `openspec/`) и принимает план. Черновики правок, проверки и тесты готовят ИИ-агенты Claude Code и Codex. По правилам [REVIEW.md](REVIEW.md) правку проверяет не автор, а отдельный ревьюер в новом сеансе. С PR #17 каждый pull request проверяет CI, а коммиты агентов помечены строкой `Co-Authored-By`.

## Лицензия

Текст распространяется по лицензии CC BY 4.0 ([LICENSE](LICENSE)).
