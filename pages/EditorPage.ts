import { Page, expect } from '@playwright/test';

export class EditorPage {
  constructor(private page: Page) {}

  // click on the "Fotos hochladen" button
  async clickUploadButton() {
    const uploadButton = this.page.locator('button:has(svg[aria-label="Fotos hochladen"])');
    await uploadButton.scrollIntoViewIfNeeded();
    await expect(uploadButton).toBeVisible({ timeout: 20000 });
    await uploadButton.click();
  }

  // upload the image
  async uploadImage(filePath: string) {
    const fileInput = this.page.locator('input[type="file"]');
    await expect(fileInput).toBeAttached();
    await fileInput.setInputFiles(filePath);
  }

  // waiting till the image will be place in the book
  async waitForImageInBook() {
    const canvas = this.page.locator('canvas, svg image');
    await expect(canvas.first()).toBeVisible({ timeout: 20000 });
  }

  // verification that image is visible on the webpage
  async isImagePlaced() {
    const canvas = this.page.locator('canvas, svg image');
    return await canvas.count() > 0 && await canvas.first().isVisible();
  }
}
