import { Page, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

export class PhotoBookConfiguratorPage {
  constructor(private page: Page) {}

  // select photo book
  async selectPhotoBook() {
       const photoBook = this.page.locator(
      'img[alt="Hochzeitseinladung Romance Letters"]'
    ).first();

    // scrolling through the page in order to find it
    await photoBook.scrollIntoViewIfNeeded();
    await expect(photoBook).toBeVisible({ timeout: 15000 });

  
    await photoBook.click();

    // button "Jetzt gestalten"
    const designButton = this.page.locator('span[data-testid="open-configurator"]', { hasText: 'Jetzt gestalten' });
    await designButton.scrollIntoViewIfNeeded();
    await expect(designButton).toBeVisible({ timeout: 15000 });
    await designButton.click();
  }

  // button "Fotos hochladen"
async clickUploadButton() {
  const uploadButton = this.page.getByRole('button', {
    name: 'Fotos hochladen',
  });

  await uploadButton.scrollIntoViewIfNeeded();
  await expect(uploadButton).toBeVisible({ timeout: 15000 });
  await uploadButton.click();
}
  // upload the image
  async uploadImage(filePath: string) {
  const fileInput = this.page.locator('input[type="file"]');

  const absolutePath = path.resolve(process.cwd(), filePath);

  // verification when file has a wrong place
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Wrong path file: ${absolutePath}`);
  }

  await fileInput.setInputFiles(absolutePath);
  }
}
