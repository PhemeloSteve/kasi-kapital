import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { logIn, logInAsAdmin } from "./support/actors";
import { loadSeed } from "./support/seed";

const seed = loadSeed();

/** WCAG 2.1 levels A and AA: the standard the site aims for. */
const STANDARDS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

/**
 * Problems we have looked at and accepted on a page, each with the reason. Keep this short and honest: a
 * rule listed here is not checked on that page. Empty means every page passes everything.
 */
const ACCEPTED: Record<string, { rule: string; why: string }[]> = {};

/** The problems axe finds on one page, as short lines saying which rule, how bad, and where. */
async function problemsOn(page: Page, path: string): Promise<string[]> {
  await page.goto(path);
  await page.waitForLoadState("load");
  const results = await new AxeBuilder({ page }).withTags(STANDARDS).analyze();
  const accepted = new Set((ACCEPTED[path] ?? []).map((entry) => entry.rule));
  return results.violations
    .filter((violation) => !accepted.has(violation.id))
    .map(
      (violation) =>
        `${path}: ${violation.id} [${violation.impact}] ${violation.help} ` +
        `(${violation.nodes.length} element(s), first: ${violation.nodes[0]?.target.join(" ")})`,
    );
}

async function scan(page: Page, paths: string[]): Promise<string[]> {
  const problems: string[] = [];
  for (const path of paths) problems.push(...(await problemsOn(page, path)));
  return problems;
}

test.describe("accessibility (WCAG 2.1 A and AA)", () => {
  test("the public pages", async ({ page }) => {
    expect(await scan(page, ["/", "/login", "/signup", "/privacy"])).toEqual([]);
  });

  test("a supporter's pages", async ({ page }) => {
    await logIn(page, seed.supporter.email);
    const paths = [
      "/investor",
      `/businesses/${seed.business.id}`,
      "/contributions",
      "/verify-identity",
      "/account/delete",
    ];
    expect(await scan(page, paths)).toEqual([]);
  });

  test("a founder's pages", async ({ page }) => {
    await logIn(page, seed.founder.email);
    expect(await scan(page, ["/business", "/business/documents", "/business/profile"])).toEqual([]);
  });

  test("an administrator's pages", async ({ page }) => {
    test.setTimeout(240_000);
    await logInAsAdmin(page);
    const paths = ["/admin", "/admin/businesses", "/admin/audit", "/admin/users"];
    expect(await scan(page, paths)).toEqual([]);
  });
});
