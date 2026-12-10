import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois la page d'accueil de Phénix et son événement", async () => {
    await expect(page.getByAltText("Logo de l'association Phénix")).toBeVisible();
    await expect(page.getByText("Phénix, déploie tes ailes !")).toBeVisible();
    await expect(page.getByText("Sortie natation adaptée")).toBeVisible();
  });
});
