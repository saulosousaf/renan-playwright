import type { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(email: string, password: string) {
    await this.page.goto('/');
    await this.page.getByRole('textbox', { name: 'Email' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Senha' }).fill(password);
    await this.page.click('button[type="submit"]');
  }

  async handle2FA(code: string) {
    await this.page.waitForURL('**/2fa-codigo**');
    await this.page.getByRole('textbox', { name: 'Código de verificação de 6 dígitos' }).fill(code);
    await this.page.getByRole('button', { name: 'Verificar Código' }).click();
  }

  async isLoggedIn(): Promise<boolean> {
    await this.page.waitForURL('**/dashboard**');
    return this.page.url().includes('dashboard');
  }
}