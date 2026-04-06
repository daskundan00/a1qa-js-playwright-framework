import { testWithAuth, expect } from "#framework/ui/fixtures/browser.fixture.js";
import { testData } from "#framework/utils/ConfigReader.js";
import BasicAuthPage from "./pages/basicAuthpage.js";
import MainPage from "./pages/MainPage.js";

testWithAuth('should perform Basic Auth action', async ({ customBrowser: browser }) => {
  const mainPage = new MainPage(browser.page);
  await mainPage.clickNavigationLink('Basic Auth');

  const basicAuth = new BasicAuthPage(browser.page);
  const message = await basicAuth.getSuccessMessage();
  expect(message).toBe(testData.successfulBasicAuthMessage);
});