import { expect } from '@playwright/test';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';
import { loginData } from '../fixtures/test-inputs';

test.describe('Login Tests', () => {
    test.beforeEach(async ({ request, loginPage }) => {
        expect((await request.post('http://localhost:8080/reset')).status()).toBe(200);
        await loginPage.openPage();
    });

    for (const [index, { username, password, expectPass }] of loginData.entries()) {
        test(`Case ${index + 1}: ${username} ${expectPass ? 'can log in' : 'cannot log in'}`, async ({ loginPage, dashboardPage, page }) => {
            const message = await loginPage.loginUser(username, password);
            if (expectPass) {
                expect(message).toBeNull();
                await expect(page).toHaveTitle('Home');
                await expect.poll(() => dashboardPage.greeting()).toContain(username);
            } else {
                expect(message).toBe('Invalid credentials');
                await expect(page).toHaveTitle('Planetarium Login');
            }
        });
    }

    test('Registration link opens account creation', async ({ loginPage, page }) => {
        await loginPage.gotoRegister();
        await expect(page).toHaveTitle('Account Creation');
    });
});
