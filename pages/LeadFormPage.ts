import { Page, expect, Locator } from '@playwright/test';

export class LeadFormPage {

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

  async fillName(name: string) {

    const nameInput = this.page.locator(
      'input[name="name"]'
    );

    await expect(nameInput).toBeVisible();

    await nameInput.fill(name);

  }

  async fillEmail(email: string) {

    const emailInput = this.page.locator(
      'input[name="email"]'
    );

    await expect(emailInput).toBeVisible();

    await emailInput.fill(email);

  }

  async fillPhone(phone: string) {

    const phoneInput = this.page.locator(
      'input[name="phone number"]'
    );

    await expect(phoneInput).toBeVisible();

    await phoneInput.fill(phone);

  }

  async acceptTerms() {

    const checkbox = this.page.locator(
      'input[name="terms"]'
    );

    await expect(checkbox).toBeAttached();
    
  }

  async submit() {

    const submitButton = this.page.getByRole(
      'button',
      {
        name: /Continuar/i
      }
    );

    await expect(submitButton).toBeVisible();

    await submitButton.click({
      force: true
    });
  }

  async expectInvalidEmailError() {

    const errorMessage = this.page.getByText(
      'Introduce un correo válido (ej. nombre@ejemplo.com)'
    );

    await expect(errorMessage).toBeVisible({
      timeout: 10000
    });
  }
}
