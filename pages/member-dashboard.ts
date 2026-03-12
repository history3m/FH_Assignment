import { expect, type Locator, type Page } from '@playwright/test';
import { SignUpPage } from './sign-up-page';

export class MemberDashboardPage {
    readonly page: Page;
    readonly bookAScanButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.bookAScanButton = page.getByRole('button', { name: 'Book a scan' });
    }

    async goto(baseURL: string) {
        await this.page.goto(`${baseURL}`);
    }

    async getBookAScanButton() : Promise<Locator> {
        return this.bookAScanButton;
    }

    async bookAScan() {
        await this.bookAScanButton.click();

        // Validate we are on sign up page by checking for presence of 'Select your plan' button
        const signUpPage = new SignUpPage(this.page);
        await expect(await signUpPage.getSelectYourPlanButton()).toBeVisible();
    }
}