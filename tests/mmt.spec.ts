import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Validate all MakeMyTrip navigation tabs', async ({ page }) => {
  const homePage = new HomePage(page);

  const tabs = [
    'Flights',
    'Hotels',
    'Homestays',
    'Trains',
    'Buses',
    'Cabs',
    'ToursAttractions',
    'Visa',
    'Cruise',
    'Forex',
    'TravelInsurance'
  ];

  await homePage.navigate();
  for (const tab of tabs) {
    console.log(`Validating ${tab} tab`);
    await homePage.clickTab(tab);
    await homePage.verifyTabActive(tab);
    await homePage.verifyCorrectFormVisible(tab);
  }
});