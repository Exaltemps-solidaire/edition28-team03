import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application et je choisis d'incarner le mécène", async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Qui êtes-vous ?" })).toBeVisible();
    await page.getByRole("button", { name: /Mécène/ }).click();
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

  await test.step("Je change de rôle pour incarner la trésorière", async () => {
    await page.getByRole("link", { name: "Changer de rôle" }).click();
    await page.getByRole("button", { name: /Trésorière/ }).click();
  });

  await test.step("Je vois le tableau de bord et j'ajoute un événement", async () => {
    await expect(page.getByRole("heading", { name: "Tableau de bord" })).toBeVisible();
    await page.getByRole("link", { name: "Ajouter un événement" }).click();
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
