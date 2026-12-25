import { expect, test } from "@playwright/test";

test("service FAQs are in the initial HTML and expand in the browser", async ({
  page,
  request,
}) => {
  const path = "/services/website-development";
  const response = await request.get(path);
  const body = (await response.text()).split("</head>")[1];
  const answer = "A quote depends on the page count";
  expect(response.status()).toBe(200);
  expect(body).toContain(answer);

  await page.goto(path);
  const question = page.getByRole("button", {
    name: "How much does website development cost in Pune?",
  });
  await expect(page.getByText(answer, { exact: false })).toBeHidden();
  await question.click();
  await expect(page.getByText(answer, { exact: false })).toBeVisible();
});

test("consultation clicks enqueue a GA4 event without contact details", async ({ page }) => {
  await page.route("https://www.googletagmanager.com/**", (route) => route.abort());
  await page.goto("/");
  await page.getByRole("link", { name: "Get Free Consultation" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  const conversions = await page.evaluate(() => {
    const { dataLayer } = window as Window & { dataLayer: ArrayLike<unknown>[] };
    return dataLayer.map((entry) => Array.from(entry)).filter(([command]) => command === "event");
  });
  expect(conversions).toContainEqual(["event", "consultation_click"]);
});
