import { expect, test } from "@playwright/test";

async function addSmartwatchToCart(page) {
  await page.goto("/");
  await page.getByRole("link", { name: "Smartwatch", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Smartwatch", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await page.getByRole("link", { name: "Shopping Cart" }).click();
  await expect(
    page.getByRole("heading", { name: "Total Items: 1" }),
  ).toBeVisible();
}

async function createAccountAndOpenCheckout(page) {
  await page.getByRole("link", { name: "Get Started" }).click();
  await expect(page).toHaveURL(/\/auth$/);
  await page.getByRole("button", { name: "Sign Up" }).click();
  await page.getByLabel("Name").fill("Checkout Buyer");
  await page.getByLabel("Email").fill("buyer@example.test");
  await page.getByLabel("Password").fill("checkout123");
  await page.getByRole("button", { name: "Sign Up" }).click();
  await expect(page).toHaveURL(/\/$/);

  await page.getByRole("link", { name: "Shopping Cart" }).click();
  await page.getByRole("link", { name: "Checkout" }).click();
  await expect(
    page.getByRole("heading", { name: "Order Details" }),
  ).toBeVisible();
}

test("guest checkout requires login and rejects invalid credentials", async ({
  page,
}) => {
  await addSmartwatchToCart(page);

  await expect(
    page.getByText("Please login to proceed with checkout."),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Checkout" })).toHaveCount(0);
  await page.getByRole("link", { name: "login", exact: true }).click();

  await page.getByLabel("Email").fill("unknown@example.test");
  await page.getByLabel("Password").fill("wrongpass");
  await page.getByRole("button", { name: "Log In" }).click();

  await expect(page.getByText("Invalid email or password.")).toBeVisible();
  await expect(page).toHaveURL(/\/auth$/);
});

test("checkout validates required address and phone fields", async ({ page }) => {
  await addSmartwatchToCart(page);
  await createAccountAndOpenCheckout(page);

  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page.getByText("Address is required")).toBeVisible();
  await expect(page.getByText("Phone is required")).toBeVisible();

  await page.getByLabel("Address").fill("1");
  await page.getByLabel("Phone").fill("123");
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(
    page.getByText("Address must be at least 2 characters"),
  ).toBeVisible();
  await expect(
    page.getByText("Please enter a valid 10-digit phone number"),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Order Details" }),
  ).toBeVisible();
});

test("valid checkout places an order and clears the cart", async ({ page }) => {
  await addSmartwatchToCart(page);
  await createAccountAndOpenCheckout(page);

  await page.getByRole("link", { name: "Shopping Cart" }).click();
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await expect(
    page.getByRole("heading", { name: "Total Items: 2" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Total Price: $254.98" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Checkout" }).click();
  const totalRow = page.getByRole("row").filter({ hasText: "Total" });
  await expect(totalRow).toContainText("2");
  await expect(totalRow).toContainText("$254.98");

  await page.getByLabel("Address").fill("123 Example Street");
  await page.getByLabel("Phone").fill("2025550142");
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(
    page.getByRole("heading", { name: "Order Complete!" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Shopping Cart" }).click();
  await expect(page.getByRole("heading", { name: "Your cart is empty" })).toBeVisible();
});

test("empty cart cannot open checkout directly", async ({ page }) => {
  await page.goto("/checkout");

  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByRole("heading", { name: "Featured Products" }),
  ).toBeVisible();
});
