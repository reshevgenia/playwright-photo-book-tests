import { test, expect } from '@playwright/test';
import { PhotoBookConfiguratorPage } from '../../pages/PhotoBookConfiguratorPage';
import { EditorPage } from '../../pages/EditorPage';

test('User can upload and place an image into a photo book', async ({ page }) => {
  
  const configurator = new PhotoBookConfiguratorPage(page);
  const editor = new EditorPage(page);

  //click upload button
  await editor.clickUploadButton();

  //upload the image
  await configurator.uploadImage('test-data/images/P1010800.JPG');

  //waiting till image will be rendering on the screen
  await editor.waitForImageInBook();

  //image in placed
  expect(await editor.isImagePlaced()).toBeTruthy();
});