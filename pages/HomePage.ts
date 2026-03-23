import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  private page;

  constructor(page: Page) {
    this.page = page;
  }
  private getTab(tabName: string): Locator {
    return this.page.locator(`[data-cy="menu_${tabName}"] a`);
  }
  async clickWithRetry(locator: Locator, maxAttempts = 2) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await locator.click({ timeout: 2000 });
      return;
    } catch (error) {
      console.log(`trying fallback`);
      await this.page.locator('body').click({ position: { x: 0, y: 0 } });
      await this.page.waitForTimeout(1000);
    }
  }
  throw new Error('Element not clickable after retries');
}

  private getForm(tabName: string): Locator {
    const specialCases: Record<string, string> = {
      Homestays: 'homesAndVillasSW',
      Trains:'railSW',
      Buses:'busSW',
      Cabs:'cabsSW',
      ToursAttractions:'AcmeSW',
      Visa:'hdsw ',
      Forex:'forex-listing',
      Cruise:'CruiseSW',
      TravelInsurance:'CommonLandingDT-TravelFormWrapper'
    };

    const lower =
      specialCases[tabName] ||
      tabName.toLowerCase().replace(/s$/, '') + 'SW';

    return this.page.locator( `
    [data-test-id*="${lower}"]:visible,
    [data-cy*="${lower}"]:visible,
    [class*="${lower}"]:visible,
    [source_type*="${lower}"]:visible
    `);
  }

  async navigate() {
    await this.page.goto('https://www.makemytrip.com/flights');
    await this.page.waitForTimeout(3000);
  }
  async clickTab(tabName: string) {
    const tab = this.getTab(tabName);
    await this.clickWithRetry(tab);
  }
  async verifyTabActive(tabName: string) {
    await expect.soft(this.getTab(tabName)).toHaveClass(/active/);
  }
  async verifyCorrectFormVisible(tabName: string) {
    await expect.soft(this.getForm(tabName)).toBeVisible();
  }
}