# ИИ в разработке 1С

*A public guide in Russian on AI in 1C:Enterprise development. CI checks its links, downloads and examples, and one of its business rules is written and tested in the 1C language. [English summary](#in-english).*

[![CI](https://github.com/apolenkov/onec-ai-guide/actions/workflows/ci.yml/badge.svg)](https://github.com/apolenkov/onec-ai-guide/actions/workflows/ci.yml)

Открытое руководство для команд 1С: где ИИ помогает на пути задачи от заявки до сопровождения, как выбрать инструмент при ограничениях на данные и как проверить результат. Темы: 1С:Напарник, EDT и Конфигуратор, хранилище и Git, BSL Language Server, YAxUnit и Vanessa Automation, выпуск и восстановление базы, метрики.

**Сайт:** [https://apolenkov.github.io/onec-ai-guide/](https://apolenkov.github.io/onec-ai-guide/)

## Пример: заказ без адреса доставки

**Запрос.** Менеджер просит предупреждать о пустом адресе доставки при проведении заказа.

**Решение — предупреждение без подтверждения.** При проведении из формы заказа система показывает сообщение о пустом адресе и продолжает обычное проведение без дополнительного ответа пользователя. При заполненном адресе и при записи черновика сообщения нет. Остальные проверки записи, проведения и прав действуют как прежде.

Базовые сценарии относятся к заранее записанному непроведенному заказу, у которого выполнены остальные условия проведения. Пустая строка и строка из обычных пробелов считаются пустым адресом. Проверка почтовой корректности адреса в этот пример не входит.

**Ожидаемый результат.**

| Адрес | Действие менеджера | Что делает 1С |
|---|---|---|
| Заполнен | Провести | Проводит заказ без предупреждения |
| Пустой | Провести | Предупреждает и проводит заказ без подтверждения |
| Любой | Записать черновик | Сохраняет черновик без предупреждения |

Если ИИ предложит обязательное подтверждение или запрет только из-за пустого адреса, это нарушит строку «Пустой, провести». Строки таблицы и политика `warning-only` записаны в [`examples/order-address/cases.json`](examples/order-address/cases.json); модульный тест сверяет файл с README. С этими строками работают два теста:

- правило на языке 1С в [`examples/order-address/`](examples/order-address/): CI выполняет OneScript-тест всех трех строк (шесть наборов входных данных, без пропусков) и статический анализ трех файлов в BSL Language Server;
- учебный пример на [странице практики](https://apolenkov.github.io/onec-ai-guide/practice.html#experience): Playwright сверяет видимый результат и наличие предупреждения с таблицей, проверяет отсутствие кнопок подтверждения и ту же логику без JavaScript.

**Что этими проверками не доказано.** OneScript выполняет только функцию `НужноПредупреждение`, Playwright — браузерную модель. Форма, сообщение, запись, проведение и движения на платформе 1С здесь не выполняются. Для них нужен отдельный протокол на конкретной конфигурации. Имена метаданных в BSL иллюстративные; проведение из списка, программный вызов, обмен и команда «Провести и закрыть» требуют отдельной приёмки, если включены в задачу.

![Учебная карточка заказа: пустой адрес — предупреждение и проведение без подтверждения; заполненный адрес — проведение без предупреждения; черновик — запись без предупреждения](docs/media/demo.gif)

## С чего начать

- [Карта этапов разработки](https://apolenkov.github.io/onec-ai-guide/journey.html): семь этапов от требований до сопровождения.
- [Как выбрать подход](https://apolenkov.github.io/onec-ai-guide/docs/decision.html): какие сведения собрать и как сравнить варианты.
- [Как организовать разработку 1С с ИИ](https://apolenkov.github.io/onec-ai-guide/docs/team-patterns.html): хранилище или Git, ревью, проверки.
- [Кейсы и ограничения](https://apolenkov.github.io/onec-ai-guide/docs/evidence.html): опубликованные замеры и чем они ограничены.

## In English

A public guide, in Russian, for teams that build on 1C:Enterprise. It maps where AI assistants help across the delivery lifecycle (requirements, design, code, review, tests, delivery, support), how to choose a tool when source code and data access are restricted, and how to measure the result. The site is static HTML published with GitHub Pages. Every pull request runs script lint, HTML validation, unit tests of the checks, internal link and anchor checks, a comparison of each PDF with the full text of its HTML and of DOCX and PPTX with listed dated facts, and Playwright scenarios for the interactive order example and navigation. The order rule is also written in the 1C language in `examples/order-address/`: CI runs its test with OneScript and checks the code with BSL Language Server.

Every change reaches `main` through a pull request that the maintainer merges. CI runs on each pull request, and review follows [REVIEW.md](REVIEW.md). See "Как сделан проект".

## Проверить локально

Нужны Node.js 26, а для сверки скачиваемых файлов еще `pdftotext` (poppler) и `unzip`.

```sh
npm ci
npx playwright install chromium
npm run serve   # сайт на http://127.0.0.1:4173/
npm run check   # линтер, ссылки, скачиваемые файлы, сценарии в браузере
```

Проверка BSL выполняется отдельно от `npm run check`: `oscript examples/order-address/test.os` (OneScript 2.2.0). В CI отдельный job также запускает BSL Language Server. Успешный `npm run check` не означает выполнения проверок на платформе 1С.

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

С первого дня, 2026-11-27, в `main` попадает только то, что прошло через pull request, кроме начального коммита. На коммите `07e3d8b` (2026-12-06) слито 19 PR, и каждый из них слил аккаунт автора. Новые требования сначала описывают как OpenSpec change в `openspec/changes/` и архивируют в PR, который их закрывает ([CONTRIBUTING.md](CONTRIBUTING.md)); в `openspec/specs/` сейчас три спецификации.

Тексты, проверки и тесты готовят в том числе ИИ-агенты. На том же коммите три из 38 коммитов в `main` несут трейлер `Co-Authored-By: Claude`, а сообщение слитого PR #17 содержит 32 такие строки. До PR #17 трейлер есть только у одного коммита (`2a7e5a4`, 2026-11-28), поэтому по истории git нельзя сказать, как написаны более ранние тексты.

С PR #17 (`bbea092`, 2026-12-06) CI запускается на каждом pull request. Он проверяет скрипты и HTML, ссылки и якоря, сверяет PDF, DOCX и PPTX с HTML, проверяет правило заказа на 1С и прогоняет сценарии в браузере.

[REVIEW.md](REVIEW.md) (PR #13, 2026-12-02) просит ревью в свежем контексте, отдельного от автора. Правку, которую написала модель, до слияния проверяет модель другого семейства. Замечания пишет ревьюер, исправляет автор, кругов не больше трех.

Границы проверок: OneScript и BSL Language Server проверяют функцию решения и код 1С, но не запускают форму документа и не доказывают проведение заказа на платформе 1С.

Подробнее по-русски: [как я работаю с открытым кодом вместе с кодирующими агентами](https://apolenkov.github.io/open-source/).

## Лицензия

Текст распространяется по лицензии CC BY 4.0 ([LICENSE](LICENSE)).
