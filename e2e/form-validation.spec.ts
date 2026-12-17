import { expect, test } from "@playwright/test";

test.describe("form validation UX", () => {
  test("request-access preserves values and highlights businessType", async ({ page }) => {
    await page.goto("/seren-nudge/request-access");

    await page.locator("#name").fill("Lwando Merchant");
    await page.locator("#businessName").fill("Valley Café");
    // Intentionally leave businessType empty
    await page.locator("#city").fill("Johannesburg");
    await page.locator("#email").fill("merchant@example.co.za");
    await page.locator("#phone").fill("+27 82 000 0000");
    await page.locator("#message").fill("Need help with menu setup and QR codes.");

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByTestId("form-error-banner")).toBeVisible();
    await expect(page.getByText("Message sent")).toHaveCount(0);
    await expect(page.getByText("Thank you — we've got it")).toHaveCount(0);

    const businessType = page.locator("#businessType");
    await expect(businessType).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#businessType-error")).toContainText("Business type is required");

    await expect(page.locator("#name")).toHaveValue("Lwando Merchant");
    await expect(page.locator("#businessName")).toHaveValue("Valley Café");
    await expect(page.locator("#city")).toHaveValue("Johannesburg");
    await expect(page.locator("#email")).toHaveValue("merchant@example.co.za");
    await expect(page.locator("#phone")).toHaveValue("+27 82 000 0000");
    await expect(page.locator("#message")).toHaveValue(
      "Need help with menu setup and QR codes.",
    );
    await expect(businessType).toHaveValue("");
  });

  test("contact preserves values and highlights message", async ({ page }) => {
    await page.goto("/contact");

    await page.locator("#name").fill("Lwando Contact");
    await page.locator("#company").fill("Seren Tech");
    await page.locator("#email").fill("hello@example.co.za");
    await page.locator("#phone").fill("+27 83 111 2222");
    await page.locator("#interest").selectOption("Seren Nudge");
    // Intentionally leave message empty

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByTestId("form-error-banner")).toBeVisible();
    await expect(page.getByText("Thank you for reaching out.")).toHaveCount(0);

    const message = page.locator("#message");
    await expect(message).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#message-error")).toContainText("Message is required");

    await expect(page.locator("#name")).toHaveValue("Lwando Contact");
    await expect(page.locator("#company")).toHaveValue("Seren Tech");
    await expect(page.locator("#email")).toHaveValue("hello@example.co.za");
    await expect(page.locator("#phone")).toHaveValue("+27 83 111 2222");
    await expect(page.locator("#interest")).toHaveValue("Seren Nudge");
    await expect(message).toHaveValue("");
  });
});
