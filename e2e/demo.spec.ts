import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois la page d'accueil de Phénix", async () => {
    await expect(page.getByAltText("Logo de l'association Phénix")).toBeVisible();
    await expect(page.getByText("Phénix, déploie tes ailes !")).toBeVisible();
  });

  await test.step("Je vois les chiffres clés de l'association", async () => {
    await expect(page.getByText("Licenciés depuis la création")).toBeVisible();
  });

  await test.step("Je clique sur Nous soutenir et j'atteins le formulaire de contact", async () => {
    await page.getByRole("link", { name: "Nous soutenir" }).click();
    await expect(page.getByLabel("E-mail")).toBeVisible();
  });

  await test.step("Depuis le back office, j'ajoute un événement", async () => {
    await page.goto("/back-office");
    await page.getByLabel("Titre").fill("Sortie démo");
    await page.getByLabel("Date").fill("Samedi prochain");
    await page.getByLabel("Description").fill("Événement ajouté depuis la démo automatique.");
    await page.getByRole("button", { name: "Enregistrer" }).click();
    await expect(page.getByText("Événement enregistré")).toBeVisible();
  });

  await test.step("Je retrouve l'événement ajouté sur l'accueil", async () => {
    await page.goto("/");
    await expect(page.getByText("Sortie démo")).toBeVisible();
  });
});
