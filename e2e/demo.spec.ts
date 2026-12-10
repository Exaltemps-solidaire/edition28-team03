import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application et je vois la page d'accueil de Phénix", async () => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Le sport pour chacun/ }),
    ).toBeVisible();
  });

  await test.step("Je clique sur Devenir partenaire et j'atteins la page mécène", async () => {
    await page.getByRole("link", { name: "Devenir partenaire" }).click();
    await expect(
      page.getByRole("heading", { name: "À quoi sert votre soutien ?" }),
    ).toBeVisible();
  });

  await test.step("Je prends contact et j'atteins le formulaire", async () => {
    await page.getByRole("link", { name: "✉️ Prendre contact avec Phénix" }).click();
    await expect(page.getByLabel("Votre adresse e-mail")).toBeVisible();
  });

  await test.step("Je remplis le formulaire et j'atteins la confirmation", async () => {
    await page.getByLabel("Vous êtes").selectOption("mecene");
    await page.getByLabel("Votre nom").fill("Sophie Martin");
    await page.getByLabel("Votre adresse e-mail").fill("sophie.martin@exemple.fr");
    await page.getByRole("button", { name: "Envoyer mon message →" }).click();
    await expect(page.getByRole("heading", { name: "Message envoyé !" })).toBeVisible();
  });

  await test.step("J'accède directement au back office en tant que trésorière et j'ajoute un événement", async () => {
    await page.goto("/back-office");
    await expect(page.getByRole("heading", { name: "Tableau de bord" })).toBeVisible();
    await page.getByRole("link", { name: "Ajouter un événement" }).click();
    await page.getByLabel("Titre").fill("Sortie démo");
    await page.getByLabel("Date").fill("Samedi prochain");
    await page.getByLabel("Description").fill("Événement ajouté depuis la démo automatique.");
    await page.getByRole("button", { name: "Enregistrer" }).click();
    await expect(page.getByText("Événement enregistré")).toBeVisible();
  });

  await test.step("Je retrouve l'événement ajouté dans l'agenda des activités", async () => {
    await page.goto("/activites");
    await expect(page.getByText("Sortie démo")).toBeVisible();
  });
});
