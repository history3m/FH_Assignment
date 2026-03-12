import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/sign-in-page';
import { SignUpPage } from '../pages/sign-up-page';
import { MemberDashboardPage } from '../pages/member-dashboard';

test('Schedule MRI Scan with Skeletal and Neurological Assessment plus Lungs CT Scan and Heart CT Scan addons',
        async ({ page }) => {
    const signInPage = new SignInPage(page);

    // For the purposes of the assignment, I am setting the baseURL directly here
    // With more time, I would let this be configurable so we could run these tests in multiple environments
    await signInPage.goto("https://myezra-staging.ezra.com");
    await signInPage.acceptCookies();
    // For the purposes of the assignment, I am using the user's credentials directly here
    // With more time, I would add functionality to retrieve the user's credentials and PII from a secure source
    await signInPage.signUp('FH', `Assignment`, `fh_assignment@yopmail.com`, '1234567890', 'Password4132');

    const signUpPage = new SignUpPage(page);
    await signUpPage.selectScanAndAddOns('MRI Scan with Skeletal and Neurological Assessment',
        ['Lungs CT Scan', 'Heart CT Scan'],
        {
            'Chest Symptoms': false, 'Cardiac Stent': false, 'Pacemaker': false, 'Coronary History': false,
            'Coronary Artery Calcium Score Past 3 Years': false, 'Coronary Artery Calcium Score Over 400': false,
        },
        '01-23-1945',
        'Male',
    );
    await signUpPage.scheduleScan('SimonMed Imaging Centers', 'Additional scheduling info', true);
    await signUpPage.payForAppointment('4242424242424242', '02/27', '123', 'United States', '78701');
});

[
    { name: 'Yes for Chest Symptoms', preScreenAnswers: {
        'Chest Symptoms': true, 'Cardiac Stent': false, 'Pacemaker': false, 'Coronary History': false,
        'Coronary Artery Calcium Score Past 3 Years': false, 'Coronary Artery Calcium Score Over 400': false,
    }},
    { name: 'Yes for Cardiac Stent', preScreenAnswers: {
        'Chest Symptoms': false, 'Cardiac Stent': true, 'Pacemaker': false, 'Coronary History': false,
        'Coronary Artery Calcium Score Past 3 Years': false, 'Coronary Artery Calcium Score Over 400': false
    }},
    { name: 'Yes for Pacemaker', preScreenAnswers: {
        'Chest Symptoms': false, 'Cardiac Stent': false, 'Pacemaker': true, 'Coronary History': false,
        'Coronary Artery Calcium Score Past 3 Years': false, 'Coronary Artery Calcium Score Over 400': false
    }},
    { name: 'Yes for Coronary History', preScreenAnswers: {
        'Chest Symptoms': false, 'Cardiac Stent': false, 'Pacemaker': false, 'Coronary History': true,
        'Coronary Artery Calcium Score Past 3 Years': false, 'Coronary Artery Calcium Score Over 400': false
    }},
    { name: 'Yes for Coronary Artery Calcium Score Past 3 Years', preScreenAnswers: {
        'Chest Symptoms': false, 'Cardiac Stent': false, 'Pacemaker': false, 'Coronary History': false,
        'Coronary Artery Calcium Score Past 3 Years': true, 'Coronary Artery Calcium Score Over 400': false
    }},
    { name: 'Yes for Coronary Artery Calcium Score Over 400', preScreenAnswers: {
        'Chest Symptoms': false, 'Cardiac Stent': false, 'Pacemaker': false, 'Coronary History': false,
        'Coronary Artery Calcium Score Past 3 Years': false, 'Coronary Artery Calcium Score Over 400': true
    }},
].forEach(({ name, preScreenAnswers }) => {
    test(`Schedule Heart CT Scan with ${name}`, async ({ page }) => {
        const signInPage = new SignInPage(page);
        await signInPage.goto('https://myezra-staging.ezra.com');
        await signInPage.acceptCookies();
        await signInPage.signIn('fh_test3@yopmail.com', 'Password4132');

        const memberDashboardPage = new MemberDashboardPage(page);
        await memberDashboardPage.bookAScan();

        const signUpPage = new SignUpPage(page);
        await signUpPage.selectScanAndAddOns('Heart CT Scan', [], preScreenAnswers);
        await expect(await signUpPage.getThisProductIsntRightForYouHeader()).toBeVisible();
    });
 });