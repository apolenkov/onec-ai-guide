import { expect, test } from "@playwright/test";

test("old landing-page fragments open their new pages", async ({ page, baseURL }) => {
  await page.goto("index.html");
  const bookmarks = await page.locator("[data-bookmark]").evaluateAll((spans) =>
    spans.map((span) => ({ id: span.id, target: span.dataset.bookmark })),
  );
  expect(bookmarks.length).toBeGreaterThan(0);

  for (const { id, target } of bookmarks) {
    await page.goto(`index.html#${id}`);
    await expect.soft(page, `#${id} should open ${target}`).toHaveURL(new URL(target, baseURL).href);
  }
});

test("a chapter opened from a map stage returns to that stage", async ({ page }) => {
  await page.goto("journey.html#code");
  const stage = page.locator("details.stage#code");
  await stage.locator(".stage-references summary").click();
  await stage.getByRole("link", { name: "Astra Developer Platform: функции и границы" }).click();

  await expect(page).toHaveURL(/docs\/astra-platform\.html\?stage=code$/);
  const back = page.locator("header [data-return-link]");
  await expect(back).toHaveText('← К этапу "Код"');

  await back.click();
  await expect(page).toHaveURL(/journey\.html#code$/);
  await expect(stage).toHaveAttribute("open", "");
  await expect(page.locator("details.stage#tests")).not.toHaveAttribute("open", "");
});

test("chapter parts keep the stage the reader came from", async ({ page }) => {
  await page.goto("docs/tools.html?stage=tests");
  for (const href of await page.locator("[data-stage-link]").evaluateAll((links) => links.map((link) => link.href))) {
    expect(new URL(href).searchParams.get("stage")).toBe("tests");
  }
});

const LANDING_ROUTES = [
  { link: "Глава о платформе", label: "← К инструментам на главной", section: "tools" },
  { link: "Каталог инструментов, навыков и плагинов для 1С", label: "← К источникам на главной", section: "sources" },
  { link: "Как вести задачу в хранилище 1С или Git и проверить результат", label: "← К работе команды на главной", section: "team" },
];

for (const route of LANDING_ROUTES) {
  test(`a chapter opened from #${route.section} on the landing page returns there`, async ({ page }) => {
    await page.goto("index.html");
    await page.getByRole("link", { name: route.link, exact: true }).click();

    const back = page.locator("header [data-return-link]");
    await expect(back).toHaveText(route.label);
    await back.click();
    await expect(page).toHaveURL(new RegExp(`/index\\.html#${route.section}$`));
  });
}

test("the practice page shows one step at a time", async ({ page }) => {
  await page.goto("practice.html#choice");
  const steps = page.getByRole("navigation", { name: "Шаги разбора" });

  await expect(page.locator("section#choice")).toBeVisible();
  await expect(page.locator("section#experience")).toBeHidden();
  await expect(steps.getByRole("link", { name: /Выбор инструмента/ })).toHaveAttribute("aria-current", "step");

  await steps.getByRole("link", { name: /Структура проекта/ }).click();
  await expect(page.locator("section#workflow")).toBeVisible();
  await expect(page.locator("section#choice")).toBeHidden();
});
