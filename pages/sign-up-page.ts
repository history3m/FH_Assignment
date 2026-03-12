import { expect, type Locator, type Page } from '@playwright/test';

export class SignUpPage {
    readonly page: Page;

    readonly selectYourPlanButton: Locator;
    readonly dobInput: Locator;
    readonly sexInput: Locator;

    readonly mriScanCard: Locator;
    readonly mriScanSpineCard: Locator;
    readonly mriScanSkeletalNeurologicalCard: Locator;
    readonly heartCtScanCard: Locator;
    readonly lungsCtScanCard: Locator;

    readonly heartCtScanAddOnCard: Locator;
    readonly lungsCtScanAddOnCard: Locator;
    readonly selectPlanContinueButton: Locator;

    readonly chestSymptomsYesButton: Locator;
    readonly chestSymptomsNoButton: Locator;
    readonly cardiacStentYesButton: Locator;
    readonly cardiacStentNoButton: Locator;
    readonly pacemakerYesButton: Locator;
    readonly pacemakerNoButton: Locator;
    readonly coronaryHistoryYesButton: Locator;
    readonly coronaryHistoryNoButton: Locator;
    readonly coronarArteryCalciumScorePast3YearsYesButton: Locator;
    readonly coronarArteryCalciumScorePast3YearsNoButton: Locator;
    readonly coronarArteryCalciumScoreOver400YesButton: Locator;
    readonly coronarArteryCalciumScoreOver400NoButton: Locator;
    readonly preScanModelSubmitButton: Locator;
    readonly thisProductIsntRightForYouHeader: Locator;

    readonly scheduleYourScanHeader: Locator;
    readonly additionalSchedulingInformationHeader: Locator;
    readonly timesAreDisplayedInText: Locator;
    readonly amTimeSlotLabels: Locator;
    readonly pmTimeSlotLabels: Locator;
    readonly iUnderstandButton: Locator;
    readonly scheduleScanAndReserveAppointmentSubmitButton: Locator;

    readonly reserveYourAppointmentHeader: Locator;
    readonly cardNumberInput: Locator;
    readonly expirationDateInput: Locator;
    readonly securityCodeInput: Locator;
    readonly countryCombobox: Locator;
    readonly zipCodeInput: Locator;
    readonly requestedTimeSlotsHeader: Locator;

    constructor(page: Page) {
        this.page = page;

        this.selectYourPlanButton = page.getByRole('button', { name: 'Select your plan' });
        this.dobInput = page.locator('id=dob');
        this.sexInput = page.getByRole('combobox');

        this.mriScanCard = page.getByTestId('FB30-encounter-card');
        this.mriScanSpineCard = page.getByTestId('FB60-encounter-card');
        this.mriScanSkeletalNeurologicalCard = page.getByTestId('BLUEPRINTNR-encounter-card');
        this.heartCtScanCard = page.getByTestId('GATEDCAC-encounter-card');
        this.lungsCtScanCard = page.getByTestId('LUNG-encounter-card');

        this.heartCtScanAddOnCard = page.getByTestId('gatedcac-addon-card');
        this.lungsCtScanAddOnCard = page.getByTestId('lung-addon-card');
        this.selectPlanContinueButton = page.getByTestId('select-plan-submit-btn');

        this.chestSymptomsYesButton = page.getByTestId('yes-chest-symptoms');
        this.chestSymptomsNoButton = page.getByTestId('no-chest-symptoms');
        this.cardiacStentYesButton = page.getByTestId('yes-gatedCacStent');
        this.cardiacStentNoButton = page.getByTestId('no-gatedCacStent');
        this.pacemakerYesButton = page.getByTestId('yes-pacemaker');
        this.pacemakerNoButton = page.getByTestId('no-pacemaker');
        this.coronaryHistoryYesButton = page.getByTestId('yes-coronaryHistory');
        this.coronaryHistoryNoButton = page.getByTestId('no-coronaryHistory');
        this.coronarArteryCalciumScorePast3YearsYesButton = page.getByTestId('yes-previousCacScoreThreeYears');
        this.coronarArteryCalciumScorePast3YearsNoButton = page.getByTestId('no-previousCacScoreThreeYears');
        this.coronarArteryCalciumScoreOver400YesButton = page.getByTestId('yes-previousCacScoreOver400');
        this.coronarArteryCalciumScoreOver400NoButton = page.getByTestId('no-previousCacScoreOver400');
        this.preScanModelSubmitButton = page.getByTestId('cac-prescreen-modal-submit-btn');
        this.thisProductIsntRightForYouHeader = page.getByRole('heading', {
            name: "We're sorry, this product isn't right for you."
        });

        this.scheduleYourScanHeader = page.getByRole('heading', { name: 'Schedule your scan' });
        this.additionalSchedulingInformationHeader = page.getByRole('heading', {
            name: 'Additional Scheduling Information: '
        });
        this.timesAreDisplayedInText = page.getByText('The time(s) are displayed');
        this.amTimeSlotLabels = page.getByText(/ AM$/);
        this.pmTimeSlotLabels = page.getByText(/ PM$/);
        this.iUnderstandButton = page.getByRole('button', { name: 'I understand' });
        this.scheduleScanAndReserveAppointmentSubmitButton = page.getByRole('button', { name: 'Continue' });

        this.reserveYourAppointmentHeader = page.getByRole('heading', { name: 'Reserve your appointment' });
        this.cardNumberInput = page.locator('id=payment-numberInput');
        this.expirationDateInput = page.locator('id=payment-expiryInput');
        this.securityCodeInput = page.locator('id=payment-cvcInput');
        this.countryCombobox = page.locator('id=payment-countryInput');
        this.zipCodeInput = page.locator('id=payment-postalCodeInput');
        this.requestedTimeSlotsHeader = page.getByRole('heading', {
            name: 'Your requested time slots have been received.'
        });
    }

    async goto(baseURL: string) {
        await this.page.goto(`${baseURL}/sign-up/select-plan`);
    }

    async getSelectYourPlanButton() : Promise<Locator> {
        return this.selectYourPlanButton;
    }

    async selectScanAndAddOns(scan: string, addOns: string[], preScreenAnswers: Record<string, boolean>, dob: string = '', sex: string = '') {
        // Fill in the new member's DOB and sex if present
        if (dob) {
            await this.dobInput.fill(dob);
        }
        if (sex) {
            await this.sexInput.fill(sex);
        }

        switch(scan) {
            case 'MRI Scan':
                await this.mriScanCard.click();
                break;
            case 'MRI Scan with Spine':
                await this.mriScanSpineCard.click();
                break;
            case 'MRI Scan with Skeletal and Neurological Assessment':
                await this.mriScanSkeletalNeurologicalCard.click();
                break;
            case 'Heart CT Scan':
                await this.heartCtScanCard.click();
                break;
            case 'Lungs CT Scan':
                await this.lungsCtScanCard.click();
                break;
        }

        for (const addOn of addOns) {
            switch(addOn) {
                case 'Heart CT Scan':
                    // Cannot select Heart CT Scan add-on if Heart CT Scan is selected as primary scan
                    expect(scan).not.toBe('Heart CT Scan');
                    await this.heartCtScanAddOnCard.click();
                    break;
                case 'Lungs CT Scan':
                    // Cannot select Lungs CT Scan add-on if Heart/Lungs CT Scan is selected as primary scan
                    expect(scan).not.toBe('Heart CT Scan');
                    expect(scan).not.toBe('Lungs CT Scan');
                    await this.lungsCtScanAddOnCard.click();
                    break;
            }
        }

        await this.selectPlanContinueButton.click();

        // Answer prescreen questions if Heart CT Scan is selected as either primary scan or add-on
        if (scan === 'Heart CT Scan' || addOns.includes('Heart CT Scan')) {
            await this.answerPreScreenQuestions(preScreenAnswers);
        }
    }

    async answerPreScreenQuestions(preScreenAnswers: Record<string, boolean>) {
        for (const [question, answer] of Object.entries(preScreenAnswers)) {
            switch(question) {
                case 'Chest Symptoms':
                    if (answer) {
                        await this.chestSymptomsYesButton.click();
                    } else {
                        await this.chestSymptomsNoButton.click();
                    }
                    break;
                case 'Cardiac Stent':
                    if (answer) {
                        await this.cardiacStentYesButton.click();
                    } else {
                        await this.cardiacStentNoButton.click();
                    }
                    break;
                case 'Pacemaker':
                    if (answer) {
                        await this.pacemakerYesButton.click();
                    } else {
                        await this.pacemakerNoButton.click();
                    }
                    break;
                case 'Coronary History':
                    if (answer) {
                        await this.coronaryHistoryYesButton.click();
                    } else {
                        await this.coronaryHistoryNoButton.click();
                    }
                    break;
                case 'Coronary Artery Calcium Score Past 3 Years':
                    if (answer) {
                        await this.coronarArteryCalciumScorePast3YearsYesButton.click();
                    } else {
                        await this.coronarArteryCalciumScorePast3YearsNoButton.click();
                    }
                    break;
                case 'Coronary Artery Calcium Score Over 400':
                    if (answer) {
                        await this.coronarArteryCalciumScoreOver400YesButton.click();
                    } else {
                        await this.coronarArteryCalciumScoreOver400NoButton.click();
                    }
                    break;
            }
        }

        await this.preScanModelSubmitButton.click();
    }

    async getThisProductIsntRightForYouHeader() : Promise<Locator> {
        return this.thisProductIsntRightForYouHeader;
    }

    async scheduleScan(center: string, isSkeletalNeurologicalScan: boolean) {
        // Validate we are on 'Schedule your scan' step by looking for this header
        await expect(this.scheduleYourScanHeader).toBeVisible();

        await this.page.getByText(center).click();

        let numberOfTimeSlotsPerAppointment: number = 3; // Default to 3 time slots per appointment
        if (await this.additionalSchedulingInformationHeader.isHidden()) {
            // Only 1 time slot per appointment is bookable if 'Additional Scheduling Information' section is missing
            numberOfTimeSlotsPerAppointment = 1;
        }

        let appts: number = 0; // Counter to track how many appointments we have booked
        let month: number = new Date().getMonth() + 1; // getMonth() returns 0-indexed month so add 1
        let day: number = 1; // Start with 1st day of the month
        let daySelected: boolean = false; // Flag to track if we have selected a day so we can pick time slots

        // Book double the time slots if it's a MRI Scan with Skeletal and Neurological Assessment
        const timeSlotsToBook = isSkeletalNeurologicalScan ?
            numberOfTimeSlotsPerAppointment * 2 : numberOfTimeSlotsPerAppointment;
        while (appts < timeSlotsToBook) {
            while (day < 32) {
                await this.page.getByTestId(`${month}-${day}-cal-day-content`).click();
                if (await this.timesAreDisplayedInText.isVisible()) {
                    daySelected = true;
                    break;
                }
                
                // Only increment day if no time slots for a day are available
                day++;
            }

            if (day === 32) {
                month++; // Move to next month since we exhausted all days in current month
                day = 1; // Reset day to 1 for new month
            }
            if (month === 13) {
                month = 1; // Reset month to January if we go past December
            }

            if (!daySelected) {
                continue; // If we haven't selected a day yet, keep looking for an available day
            }

            const combinedTimeSlotLabels = await this.amTimeSlotLabels.or(this.pmTimeSlotLabels).all();
            for (const timeSlot of combinedTimeSlotLabels) {
                /* TODO: Figure out how to click time slots
                   At the moment, it seems like Playwright does not see the element:
                     - waiting for getByText(/ AM$/).or(getByText(/ PM$/)).first()
                        - locator resolved to <div class="b3--bold" data-v-ba18dd84="">3:40 PM</div>
                    - attempting click action
                    2 × waiting for element to be visible, enabled and stable
                        -  element is not visible */
                await timeSlot.click();
                if (await this.iUnderstandButton.isVisible()) {
                    await this.iUnderstandButton.click(); // Hit 'I understand' if modal appears
                }

                appts++; // Increment appts since we have successfully booked a time slot

                // Keep looking for another time slot on the same day if we haven't booked enough for the appointment yet
                if (appts % numberOfTimeSlotsPerAppointment > 0) {
                    continue;
                }
                
                daySelected = false; // Reset day selected flag to look for a new day
                break; // Move on to next day after booking enough time slots for the current appointment
            }
        }

        await this.scheduleScanAndReserveAppointmentSubmitButton.click();
        
    }

    async payForAppointment(cardNumber: string, expDate: string, secCode: string, country: string, zipCode: string) {
        // Validate we are on the payment page by looking for this header
         await expect(this.reserveYourAppointmentHeader).toBeVisible();

         await this.cardNumberInput.fill(cardNumber);
         await this.expirationDateInput.fill(expDate);
         await this.securityCodeInput.fill(secCode);
         await this.countryCombobox.selectOption(country);
         await this.zipCodeInput.fill(zipCode);

         await this.scheduleScanAndReserveAppointmentSubmitButton.click();
         await expect(this.requestedTimeSlotsHeader).toBeVisible(); // Validate that our requested time slots were received
    }
}