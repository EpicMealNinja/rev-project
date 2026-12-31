import { expect } from '@playwright/test';
import { registrationData } from '../fixtures/test-inputs';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';

test.describe('Registration Tests', () => {
    test.beforeEach(async ({ request }) => {
        const response = await request.post('http://localhost:8080/reset');
        expect(response.status(), 'Start Planetarium with --environment test to enable /reset').toBe(200);
    });

    for (const [index, { username, password, expectedMessage }] of registrationData.entries()) {
        test(`Case ${index + 1}: ${expectedMessage}`, async ({ registrationPage }) => {
            await registrationPage.openPage();
            const message = await registrationPage.registerUser(username, password);
            expect(message).toBe(expectedMessage);
        });
    }
});
