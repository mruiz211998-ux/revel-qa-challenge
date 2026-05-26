import { Page, Locator, expect } from '@playwright/test';

export class CarsPage {
  private readonly acceptCookiesButton: Locator;

  constructor(private page: Page) {
    this.acceptCookiesButton = page.getByRole('button', {
      name: 'Aceptar'
    });
  }

  async goto() {
    await this.page.goto('/coches');
    await this.acceptCookiesIfPresent();
  }

  private async acceptCookiesIfPresent() {

    try {

      await this.acceptCookiesButton.waitFor({
        state: 'visible',
        timeout: 5000
      });

      await this.acceptCookiesButton.click();

      await this.acceptCookiesButton.waitFor({
        state: 'hidden',
        timeout: 5000
      });

      console.log('Cookies accepted');

    } catch {

      console.log('Cookie banner not displayed');

    }

  }

  async selectFirstCar() {

    const firstDesktopCard = this.page.locator(
      'div[class*="Grid_grid__card--desktop"]').first();

    await expect(firstDesktopCard).toBeVisible();

    await firstDesktopCard.scrollIntoViewIfNeeded();

    const carLink = firstDesktopCard.locator(
      'a[href^="/es/es/coches/"]'
    );

    await expect(carLink).toBeVisible();

    await carLink.click({ force: true });

  }

  async applyDieselFilter() {

    const filtersButton = this.page.locator(
      '.ShortcutsFilterBar_fixedFilter__button__czvWy'
    );

    await expect(filtersButton).toBeVisible({
      timeout: 10000
    });

    await filtersButton.scrollIntoViewIfNeeded();

    await filtersButton.click({
      force: true
    });

    await this.page.waitForTimeout(1000);
      const fuelSection = this.page.locator(
        'li:has-text("Combustible")'
      );

    await expect(fuelSection).toBeVisible({
      timeout: 10000
    });

    const dieselOption = this.page.locator(
      'li.FilterAside_aside__option__YqLkg:has-text("Diesel")'
    );

    await expect(dieselOption).toBeVisible({
      timeout: 10000
    });

    await dieselOption.scrollIntoViewIfNeeded();

    await dieselOption.click({
      force: true
    });
  }

  async clearFilters() {

    const clearButton = this.page.locator(
      'button:has-text("Borrar")').first();

    await expect(clearButton).toBeVisible({
      timeout: 10000
    });

    await clearButton.scrollIntoViewIfNeeded();

    await clearButton.click({
      force: true
    });
  }

  async getCarsCount() {
    return await this.page.locator('article').count();
  }
}
