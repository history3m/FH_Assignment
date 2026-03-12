import { expect, type Locator, type Page } from '@playwright/test';
import { SignUpPage } from './sign-up-page';
import { MemberDashboardPage } from './member-dashboard';

export class SignInPage {
    readonly page: Page;

    readonly acceptCookiesButton: Locator;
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

        this.acceptCookiesButton = page.getByRole('button', { name: 'Accept' });
        this.joinLink = page.getByRole('link', { name: 'Join' });
        this.emailInput = page.locator('id=email');
        this.passwordInput = page.locator('id=password');
        this.submitButton = page.getByRole('button', { name: 'Submit' });

        this.joinHeader = page.getByRole('heading', {
            name: 'In a few steps you’ll do another great thing for your health.',
        });
        this.firstNameInput = page.locator('id=firstName');
        this.lastNameInput = page.locator('id=lastName');
        this.phoneNumberInput = page.locator('id=phoneNumber');
        this.termsOfUseButton = page.getByRole('button', { name: "I agree to Ezra's" });
        this.marketingEmailButton = page.getByRole('button', {
            name: 'I agree to receive marketing communications via email.',
        });
        this.marketingPhoneButton = page.getByRole('button', {
            name: 'I agree that Ezra, directly or by third parties acting on its behalf, may send marketing messages',
        });
    }

    async goto(baseURL: string) {
        await this.page.goto(`${baseURL}/sign-in`);
    }

    async acceptCookies() {
        if (await this.acceptCookiesButton.isVisible()) {
            await this.acceptCookiesButton.click();
        }
    }

    async join() {
        await this.joinLink.click();
        await expect(this.joinHeader).toBeVisible(); // Validate we are on the join form by looking for this header
    }

    async signUp(firstName: string, lastName: string, email: string, phoneNum: string, password: string) {
        await this.join();

        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.phoneNumberInput.fill(phoneNum);
        await this.passwordInput.fill(password);
        await this.termsOfUseButton.click();
        await this.marketingEmailButton.click();
        await this.marketingPhoneButton.click();
        await this.submitButton.click();

        // Validate we are on sign up page by checking for presence of "Select your plan" button
        const signUpPage = new SignUpPage(this.page);
        // It can take some time to get to the sign up page after signing up, so increased the timeout here
        await expect(await signUpPage.getSelectYourPlanButton()).toBeVisible({ timeout: 10000 });
    }

    async signIn(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();

        // Validate we are on member dashboard page by checking for presence of "Book a Scan" button
        const memberDashboardPage = new MemberDashboardPage(this.page);
        // It can take some time to get to the sign up page after signing in, so increased the timeout here
        await expect(await memberDashboardPage.getBookAScanButton()).toBeVisible({ timeout: 10000 });
    }
}