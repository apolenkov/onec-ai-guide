// A chapter opened from the map or the landing page offers a link back to the same place.
(() => {
  const stageTitles = new Map([
    ["requirements", "Требования"],
    ["design", "Проектирование"],
    ["code", "Код"],
    ["review", "Ревью"],
    ["tests", "Тесты"],
    ["delivery", "Поставка"],
    ["support", "Сопровождение"],
  ]);
  // Landing-page sections that link to chapters: ?from= value → [section id, return label].
  const landingReturns = new Map([
    ["overview", ["sources", "← К источникам на главной"]],
    ["team", ["team", "← К работе команды на главной"]],
    ["tools", ["tools", "← К инструментам на главной"]],
  ]);

  const context = new URLSearchParams(location.search);
  const stage = context.get("stage");
  const from = context.get("from");
  const fromStage = stageTitles.has(stage);
  const landingReturn = landingReturns.get(from);
  if (!fromStage && !landingReturn) return;

  for (const link of document.querySelectorAll("[data-return-link]")) {
    if (fromStage) {
      link.hash = stage;
      link.textContent = `← К этапу "${stageTitles.get(stage)}"`;
    } else {
      const [section, label] = landingReturn;
      link.href = new URL(`index.html#${section}`, link.href).href;
      link.textContent = label;
    }
  }

  // Keep the return context while the reader moves between parts of the chapter.
  for (const link of document.querySelectorAll("[data-stage-link]")) {
    const target = new URL(link.href);
    if (fromStage) target.searchParams.set("stage", stage);
    else target.searchParams.set("from", from);
    link.href = target.href;
  }
})();
