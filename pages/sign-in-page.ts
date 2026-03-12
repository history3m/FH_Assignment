import { expect, type Locator, type Page } from '@playwright/test';

export class SignInPage {
    readonly page: Page;

    readonly joinLink: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;

    readonly joinHeader: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly phoneNumberInput: Locator;
    readonly termsOfUseButton: Locator;
    readonly marketingEmailButton: Locator;
    readonly marketingPhoneButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.joinLink = page.getByRole('link', { name: 'Join' });
        this.emailInput = page.locator('id=email');
        this.passwordInput = page.locator('id=password');
        this.submitButton = page.getByRole('button', { name: 'Submit' });

        this.joinHeader = page.getByRole(
            'heading',
            { name: 'In a few steps you’ll do another great thing for your health.' }
        );
        this.firstNameInput = page.locator('id=firstName');
        this.lastNameInput = page.locator('id=lastName');
        this.phoneNumberInput = page.locator('id=phoneNumber');
        this.termsOfUseButton = page.getByRole('button', { name: "I agree to Ezra's" });
        this.marketingEmailButton = page.getByRole('button', { name: 'I agree to receive marketing communications' });
        this.marketingPhoneButton = page.getByRole('button', { name: 'I agree that Ezra' });
    }

    async goto(baseURL: string) {
        await this.page.goto(`${baseURL}/sign-in`);
    }

    async join() {
        await this.joinLink.click();
    }

    async signUp(firstName: string, lastName: string, email: string, phoneNum: string, password: string) {

    }
}