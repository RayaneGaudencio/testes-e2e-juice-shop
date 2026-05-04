import { Page, Locator } from '@playwright/test';

export class WelcomeBannerComponent {
  readonly page: Page;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.closeButton = page.getByRole('button', { name: 'Close Welcome Banner' });
  }

  async fecharSeVisivel() {
    if (await this.closeButton.isVisible()) {
      await this.closeButton.click();
    }
  }
}