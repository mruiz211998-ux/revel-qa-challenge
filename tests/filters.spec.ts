import { test, expect } from '@playwright/test';
import { CarsPage } from '../pages/CarsPage';

test.describe('Cars Filters', () => {

  test('user can apply and clear diesel filter correctly', async ({ page }) => {

    const carsPage = new CarsPage(page);

    await carsPage.goto();

    //Comprobamos el numero actual de coches en el grid
    const initialCount = await carsPage.getCarsCount();

    await carsPage.applyDieselFilter();

    //await page.waitForLoadState('networkidle');

    await page.waitForTimeout(2000);

    //Verificamos que tras aplicar el filtro el numero de coches en el grid 
    //ha cambiado
    await expect(page.locator('article'))
      .not
      .toHaveCount(initialCount);

    await carsPage.clearFilters();

    //await page.waitForLoadState('networkidle');

    await page.waitForTimeout(2000);

    //Tras limpiar el filtro comprobamos que el numero de coches vuelve a 
    //ser el original
    await expect(page.locator('article'))
      .toHaveCount(initialCount);

  });

});