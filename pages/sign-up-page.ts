import { expect, type Locator, type Page } from '@playwright/test';

export class SignUpPage {
    readonly page: Page;

    readonly selectYourScanHeader: Locator;
    readonly dobInput: Locator;
    readonly sexInput: Locator;

    readonly mriScanSkeletalNeurologicalCard: Locator;
    readonly heartCtScanCard: Locator;
    readonly heartCtScanAddOnCard: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.selectYourScanHeader = page.getByRole('heading', { name: 'Select your Scan' });
        this.dobInput = page.locator('id=dob');
        this.sexInput = page.getByRole('combobox');

        this.mriScanSkeletalNeurologicalCard = page.getByTestId('BLUEPRINTNR-encounter-card');
        this.heartCtScanCard = page.getByTestId('GATEDCAC-encounter-card');
        this.heartCtScanAddOnCard = page.getByTestId('gatedcac-addon-card');
        this.continueButton = page.getByTestId('select-plan-submit-btn');
    }

    async goto(baseURL: string) {
        await this.page.goto(`${baseURL}/sign-in`);
    }

    static async getSelectYourScanHeader() {
        return this.selectYourScanHeader;
    }
}