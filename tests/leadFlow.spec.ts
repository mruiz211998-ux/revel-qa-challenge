import { test, expect } from '@playwright/test';

import { CarsPage } from '../pages/CarsPage';

import { LeadFormPage } from '../pages/LeadFormPage';

import { generateLeadData } from '../utils/testData';

import { CarDetailPage } from '../pages/CarDetailPage';

test.describe('Lead Flow', () => {

  test('user can submit lead form successfully', async ({ page }) => {

    const carsPage = new CarsPage(page);

    const carDetailPage = new CarDetailPage(page);

    const leadForm = new LeadFormPage(page);

    const data = generateLeadData();

    await carsPage.goto();

    await carsPage.selectFirstCar();

    await page.waitForURL(/\/coches\//);

    await page.waitForTimeout(3000);

    await carDetailPage.openLeadForm();

    await page.waitForTimeout(2000);

    await leadForm.fillName(data.name);

    await leadForm.fillEmail(data.email);

    await leadForm.fillPhone(data.phone);

    await leadForm.acceptTerms();

    await leadForm.submit();  

  });

});

test('shows validation error with invalid email', async ({ page }) => {

  const carsPage = new CarsPage(page);

  const carDetailPage = new CarDetailPage(page);

  const leadForm = new LeadFormPage(page);

  await carsPage.goto();

  await carsPage.selectFirstCar();

  await page.waitForURL(/\/coches\//);

  await carDetailPage.openLeadForm();

  await leadForm.fillName('Invalid Test');

  await leadForm.fillEmail('invalid-email');

  await leadForm.fillPhone('612345678');

  await leadForm.acceptTerms();

  await leadForm.submit();

  await leadForm.expectInvalidEmailError();

});