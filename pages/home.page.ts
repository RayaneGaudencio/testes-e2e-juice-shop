import { Page } from '@playwright/test';
import { NavbarComponent } from './components/navbar.component';
import { WelcomeBannerComponent } from './components/welcome-banner.component';

export class HomePage {
  readonly page: Page;
  readonly navbar: NavbarComponent;
  readonly welcomeBanner: WelcomeBannerComponent;

  constructor(page: Page) {
    this.page = page;
    this.navbar = new NavbarComponent(page);
    this.welcomeBanner = new WelcomeBannerComponent(page);
  }

  async visitar() {
    await this.page.goto('http://localhost:4200/#/');
  }
}