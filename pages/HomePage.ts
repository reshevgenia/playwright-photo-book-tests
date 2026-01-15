import { Page } from '@playwright/test';
import { OverlayHelper } from './helpers/overlayHelper';

export class HomePage {
  private overlayHelper: OverlayHelper;

  constructor(private page: Page) {
    this.overlayHelper = new OverlayHelper(page);
  }
  // Navigate to web site
  async open() {
    await this.page.goto('https://www.kartenmacherei.de');
  }

  // Accept cookies
  async acceptCookiesIfPresent() {
    await this.overlayHelper.acceptAllBanners();
  }

  async startPhotoBookConfigurator() {
    await this.page
  .locator('section#main div.two-teasers span[data-href]')
  .first()
  .click();
  }
}
