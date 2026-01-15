import { Page, Locator } from '@playwright/test';

export class OverlayHelper {
  constructor(private page: Page) {}

  //Clicks the button if the banner is visible

  private async clickButtonIfVisible(selector: string | Locator, timeout = 5000) {
    let button: Locator;

    if (typeof selector === 'string') {
      button = this.page.locator(selector);
    } else {
      button = selector;
    }

    try {
      if (await button.isVisible({ timeout })) {
        await button.click();
        await button.waitFor({ state: 'detached', timeout }).catch(() => {});
        return true;
      }
    } catch {
      // ignore, if banner not sill visible
    }

    return false;
  }

  /** Cycle to pass the Banners */
  async acceptAllBanners() {
    const buttons = [
      /ok|akzeptieren/i,                                     // first
      /alle akzeptieren|alle acceptieren|Allez acceptieren/i, // second
      /auswahl bestätigen/i                                  // third
    ];

    // Max 3 time for each banner in order to see it
    for (const btn of buttons) {
      let attempts = 0;
      let clicked = false;

      while (attempts < 3 && !clicked) {
        clicked = await this.clickButtonIfVisible(this.page.getByRole('button', { name: btn }), 3000);
        if (!clicked) {
          // waiting a little bit more before second timeout
          await this.page.waitForTimeout(1000);
        }
        attempts++;
      }
    }
  }
}
