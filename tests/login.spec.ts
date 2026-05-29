import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('deve fazer login com sucesso', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('e2e-super-teacher-38@example.com', 'password');
  await loginPage.handle2FA('568669');
  
  expect(await loginPage.isLoggedIn()).toBeTruthy();
});