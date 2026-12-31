import { expect } from '@playwright/test';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';

test.describe('Dashboard Tests', () => {
    test.beforeEach(async ({ request }) => {
        expect((await request.post('http://localhost:8080/reset')).status()).toBe(200);
    });

    test('Unauthenticated users cannot access the dashboard', async ({ dashboardPage, page }) => {
        await dashboardPage.openWithoutLogin();
        await expect(page).toHaveTitle('Planetarium Login');
    });

    for (const user of [
        { username: 'Batman', password: 'Iamthenight1939', planet: 'Earth', moon: 'Luna', otherPlanet: 'Mars', otherMoon: 'Titan' },
        { username: 'Superman', password: 'Iamop1938', planet: 'Mars', moon: 'Titan', otherPlanet: 'Earth', otherMoon: 'Luna' },
    ]) {
        test(`${user.username} sees only their own bodies`, async ({ loginPage, dashboardPage }) => {
            await loginPage.openPage();
            expect(await loginPage.loginUser(user.username, user.password)).toBeNull();
            await dashboardPage.openPage();
            expect(await dashboardPage.greeting()).toContain(user.username);
            expect(await dashboardPage.findCelestial(user.planet, 'planet')).not.toBeNull();
            expect(await dashboardPage.findCelestial(user.moon, 'moon')).not.toBeNull();
            expect(await dashboardPage.findCelestial(user.otherPlanet, 'planet')).toBeNull();
            expect(await dashboardPage.findCelestial(user.otherMoon, 'moon')).toBeNull();
        });
    }

    test('Users cannot delete another user’s moon', async ({ loginPage, dashboardPage }) => {
        await loginPage.openPage();
        await loginPage.loginUser('Batman', 'Iamthenight1939');
        await dashboardPage.openPage();
        expect.soft(await dashboardPage.deleteMoon('Titan')).toBe('Invalid moon name');
        // Log in as the owner to verify the moon remains visible.
        await dashboardPage.logout();
        await loginPage.loginUser('Superman', 'Iamop1938');
        await dashboardPage.openPage();
        expect(await dashboardPage.findCelestial('Titan', 'moon')).not.toBeNull();
    });

    test('Logout returns to login and protects the dashboard', async ({ loginPage, dashboardPage, page }) => {
        await loginPage.openPage();
        await loginPage.loginUser('Batman', 'Iamthenight1939');
        await dashboardPage.openPage();
        await dashboardPage.logout();
        await expect(page).toHaveTitle('Planetarium Login');
        await dashboardPage.openWithoutLogin();
        await expect(page).toHaveTitle('Planetarium Login');
    });
});
