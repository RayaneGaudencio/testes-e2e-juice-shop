import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test('deve validar elementos da navbar na home', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.visitar();
  
  await homePage.welcomeBanner.fecharSeVisivel();

  await expect(homePage.navbar.menuButton).toBeVisible();
  await expect(homePage.navbar.homeButton).toBeVisible();
  await expect(homePage.navbar.searchIcon).toBeVisible();
  await expect(homePage.navbar.accountButton).toBeVisible();
  await expect(homePage.navbar.languageButton).toBeVisible();
});