import { expect, test } from "@playwright/test";
import { loadSeed } from "./support/seed";

const seed = loadSeed();

test.describe("the sign-in and sign-up forms after a mistake", () => {
  test("after a wrong password the email stays, the password is empty and the message has focus", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.getByLabel("Email address").fill(seed.supporter.email);
    await page.getByLabel("Password", { exact: true }).fill("not-the-right-password-123");
    await page.getByRole("button", { name: "Sign in" }).click();

    const message = page.getByText("Incorrect email or password.");
    await expect(message).toBeVisible();
    await expect(message).toBeFocused();
    await expect(page.getByLabel("Email address")).toHaveValue(seed.supporter.email);
    await expect(page.getByLabel("Password", { exact: true })).toHaveValue("");
  });

  test("an empty sign-up form moves focus to the first field with a problem", async ({ page }) => {
    await page.goto("/signup");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByLabel("Full name")).toBeFocused();
  });

  test("a sign-up with a short password keeps everything else and focuses the password", async ({
    page,
  }) => {
    await page.goto("/signup");
    await page.getByLabel("Full name").fill("Keep My Details");
    await page.getByLabel("Email address").fill("keep.my.details@example.com");
    await page.getByLabel("Password", { exact: true }).fill("short");
    await page.getByRole("radio", { name: /back businesses/ }).check();
    await page.getByRole("checkbox", { name: /I have read the privacy notice/ }).check();
    await page.getByRole("button", { name: "Create account" }).click();

    const password = page.getByLabel("Password", { exact: true });
    await expect(password).toBeFocused();
    await expect(password).toHaveValue("");
    await expect(page.getByLabel("Full name")).toHaveValue("Keep My Details");
    await expect(page.getByLabel("Email address")).toHaveValue("keep.my.details@example.com");
    await expect(page.getByRole("radio", { name: /back businesses/ })).toBeChecked();
    await expect(
      page.getByRole("checkbox", { name: /I have read the privacy notice/ }),
    ).toBeChecked();
  });
});
