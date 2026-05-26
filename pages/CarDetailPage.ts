import { Page, expect } from '@playwright/test';

export class CarDetailPage {

  constructor(private page: Page) {}

  async openLeadForm() {

    await this.page.waitForLoadState('domcontentloaded');

    await this.page.waitForTimeout(3000);

    const nextButton = this.page
      .getByRole('button', { name: /Siguiente/i })
      .filter({ has: this.page.locator('p') })
      .first();

    await expect(nextButton).toBeVisible({
      timeout: 15000
    });

    await nextButton.scrollIntoViewIfNeeded();

    await this.page.waitForTimeout(1000);

    await nextButton.click({
      force: true
    });

    await this.page.waitForTimeout(3000);

  }

}