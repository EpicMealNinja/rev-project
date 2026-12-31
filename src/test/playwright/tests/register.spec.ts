import { expect } from '@playwright/test';
import { registrationData } from '../fixtures/test-inputs';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';

test.describe('Registration Tests', () => {
    test.beforeEach(async ({ request }) => {
        expect((await request.post('http://localhost:8080/reset')).status()).toBe(200);
    });

    for (const [index, { username, password, expectedMessage, expectPass }] of registrationData.entries()) {
        test(`Case ${index + 1}: ${expectedMessage}`, async ({ registrationPage, loginPage }) => {
            await registrationPage.openPage();
            expect(await registrationPage.registerUser(username, password)).toBe(expectedMessage);
            await loginPage.openPage();
            expect(await loginPage.loginUser(username, password)).toBe(expectPass ? null : 'Invalid credentials');
        });
    }

    for (const [index, { username, password, message }] of [
        { username: 'U_3r', password: '5ass', message: 'Invalid username' },
        { username: 'U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-c', password: '5Pass5Pass5Pass5Pass5Pass5', message: 'Invalid username' },
        { username: 'U_3r/', password: 'Pass5Pass5Pass5Pass5Pass5000000', message: 'Invalid username' },
        { username: '4_3rdgfds', password: 'Uddrd', message: 'Invalid username' },
        { username: 'U_3r', password: '5Pass5Pass5Pass5Pass5Pass5', message: 'Invalid username' },
        { username: 'U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-c', password: 'Pass5Pass5Pass5Pass5Pass5000000', message: 'Invalid username' },
        { username: 'U_3r/', password: 'Uddrd', message: 'Invalid username' },
        { username: '4_3rdgfds', password: '5ass', message: 'Invalid username' },
    ].entries()) {
        test(`Invalid username and password ${index + 1}`, async ({ registrationPage, loginPage }) => {
            await registrationPage.openPage();
            expect(await registrationPage.registerUser(username, password)).toBe(message);
            await loginPage.openPage();
            expect(await loginPage.loginUser(username, password)).toBe('Invalid credentials');
        });
    }

    for (const [index, { username, password }] of [
        { username: 'Batman', password: 'Pass5' },
        { username: 'Superman', password: 'Pass5Pass5Pass5Pass5Pass5Pass5' },
        { username: 'Batman', password: 'Pass5Pass5Pass5Pass5Pass5Pass5' },
        { username: 'Superman', password: 'Pass5' },
    ].entries()) {
        test(`Existing username ${index + 1}`, async ({ registrationPage, loginPage }) => {
            await registrationPage.openPage();
            expect(await registrationPage.registerUser(username, password)).toBe('Invalid username');
            await loginPage.openPage();
            expect(await loginPage.loginUser(username, password)).toBe('Invalid credentials');
        });
    }

    test('Login link opens login page', async ({ registrationPage, page }) => {
        await registrationPage.openPage();
        await registrationPage.gotoLogin();
        await expect(page).toHaveTitle('Planetarium Login');
    });
});
