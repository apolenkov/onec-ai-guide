import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// The practice page lets a reader try the rule "warn before posting an order without an address".
// Each row is one path through the example and the outcome the guide promises for it.
const DECISIONS = [
  {
    name: "empty address, post: warn and ask the manager",
    address: "Пустой", action: "Провести заказ", answer: null,
    state: "warning", buttons: true, retry: false,
    result: "Адрес не заполнен. Перед проведением появится предупреждение.",
    check: "Провести первый после подтверждения и оставить второй непроведенным после отмены.",
  },
  {
    name: "empty address, post, confirm: the order is posted",
    address: "Пустой", action: "Провести заказ", answer: "Подтвердить проведение",
    state: "success", buttons: false, retry: true,
    result: "Менеджер подтвердил действие. Заказ проведен без адреса.",
    check: "После подтверждения провести заказ по прежним правилам.",
  },
  {
    name: "empty address, post, cancel: the order stays unposted",
    address: "Пустой", action: "Провести заказ", answer: "Отменить проведение",
    state: "success", buttons: false, retry: true,
    result: "Менеджер отменил проведение. Заказ не проведен.",
    check: "новый заказ остался непроведенным и новых движений нет.",
  },
  {
    name: "filled address, post: no warning",
    address: "Заполнен", action: "Провести заказ", answer: null,
    state: "success", buttons: false, retry: false,
    result: "Адрес заполнен. Заказ проводится без предупреждения.",
    check: "Провести заказ с адресом без предупреждения.",
  },
  {
    name: "empty address, draft: saved without a warning",
    address: "Пустой", action: "Записать черновик", answer: null,
    state: "success", buttons: false, retry: false,
    result: "Черновик сохранен. Предупреждение о проведении не появляется.",
    check: "Сохранить черновик с пустым адресом без предупреждения о проведении.",
  },
  {
    name: "filled address, draft: saved without a warning",
    address: "Заполнен", action: "Записать черновик", answer: null,
    state: "success", buttons: false, retry: false,
    result: "Черновик сохранен. Предупреждение не требуется.",
    check: "Сохранить черновик с адресом без предупреждения.",
  },
];

// Rows of the README table (examples/order-address/cases.json) and the page controls they map to.
const README_ROWS = JSON.parse(readFileSync(new URL("../../examples/order-address/cases.json", import.meta.url), "utf8")).cases;
const PAGE_ACTIONS = {
  "Провести": { action: "Провести заказ", answer: null },
  "Провести, затем подтвердить": { action: "Провести заказ", answer: "Подтвердить проведение" },
  "Провести, затем отменить": { action: "Провести заказ", answer: "Отменить проведение" },
  "Записать черновик": { action: "Записать черновик", answer: null },
};

test("every row of the README table has a scenario on the page", () => {
  for (const row of README_ROWS) {
    const page = PAGE_ACTIONS[row.action];
    expect(page, `no page action for "${row.action}"`).toBeDefined();
    for (const address of row.address === "Любой" ? ["Пустой", "Заполнен"] : [row.address]) {
      const covered = DECISIONS.some((d) => d.address === address && d.action === page.action && d.answer === page.answer);
      expect(covered, `${address}, ${row.action}`).toBe(true);
    }
  }
});

test.describe("order without an address", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("practice.html#experience");
  });

  for (const row of DECISIONS) {
    test(row.name, async ({ page }) => {
      const demo = page.locator(".order-demo");
      await demo.getByRole("group", { name: "Адрес доставки" }).getByLabel(row.address).check();
      await demo.getByRole("group", { name: "Действие менеджера" }).getByLabel(row.action).check();
      if (row.answer) await demo.getByRole("button", { name: row.answer }).click();

      await expect(demo.locator("[data-demo-result]")).toHaveText(row.result);
      await expect(demo.locator("[data-demo-check]")).toContainText(row.check);
      await expect(demo.locator(".demo-result")).toHaveAttribute("data-state", row.state);
      await expect(demo.getByRole("button", { name: "Подтвердить проведение" })).toBeVisible({ visible: row.buttons });
      await expect(demo.getByRole("button", { name: "Отменить проведение" })).toBeVisible({ visible: row.buttons });
      await expect(demo.getByRole("button", { name: "Проверить на новом заказе" })).toBeVisible({ visible: row.retry });
    });
  }

  test("a new order after cancelling asks again", async ({ page }) => {
    const demo = page.locator(".order-demo");
    await demo.getByRole("button", { name: "Отменить проведение" }).click();
    await demo.getByRole("button", { name: "Проверить на новом заказе" }).click();

    await expect(demo.locator("[data-demo-result]")).toHaveText(DECISIONS[0].result);
    await expect(demo.getByRole("button", { name: "Подтвердить проведение" })).toBeFocused();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the rules are shown as text and the controls stay hidden", async ({ page }) => {
    await page.goto("practice.html#experience");
    const fallback = page.locator(".demo-fallback");

    await expect(fallback).toBeVisible();
    await expect(page.locator(".demo-controls")).toBeHidden();
    await expect(fallback).toContainText("С адресом заказ проводится без предупреждения.");
    await expect(fallback).toContainText("Без адреса 1С предупреждает менеджера.");
    await expect(fallback).toContainText("отмена оставляет его непроведенным без новых движений.");
    await expect(fallback).toContainText("Черновик сохраняется без предупреждения.");
  });
});
