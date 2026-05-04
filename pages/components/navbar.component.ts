import { Page, Locator } from '@playwright/test';

export class NavbarComponent {
  readonly page: Page;
  readonly menuButton: Locator;
  readonly homeButton: Locator;
  readonly searchIcon: Locator;
  readonly accountButton: Locator;
  readonly languageButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.getByRole('button', { name: 'Open Sidenav' });
    this.homeButton = page.getByRole('button', { name: 'Back to homepage' });
    this.searchIcon = page.getByText('search');
    this.accountButton = page.getByRole('button', { name: 'Show/hide account menu' });
    this.languageButton = page.getByRole('button', { name: 'Language selection menu' });
  }
}