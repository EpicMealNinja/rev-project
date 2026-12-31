import { expect } from '@playwright/test';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';

test.describe('Delete Celestial Tests', () => {
    test.beforeEach(async ({ request, loginPage, dashboardPage }) => {
        expect((await request.post('http://localhost:8080/reset')).status()).toBe(200);
        await loginPage.openPage();
        await loginPage.loginUser('Batman', 'Iamthenight1939');
        await dashboardPage.openPage();
    });

    for (const type of ['planet', 'moon'] as const) {
        test(`Delete a ${type}`, async ({ dashboardPage }) => {
            const name = type === 'planet' ? 'DELETE THIS PLANET' : 'DELETE THIS MOON';
            const earth = await dashboardPage.findCelestial('Earth', 'planet');
            expect(earth).not.toBeNull();
            const created = type === 'planet'
                ? await dashboardPage.createPlanet(name)
                : await dashboardPage.createMoon(name, earth!.id);
            expect(created).toBeUndefined();
            await expect.poll(() => dashboardPage.findCelestial(name, type)).not.toBeNull();

            const deleted = type === 'planet'
                ? await dashboardPage.deletePlanet(name)
                : await dashboardPage.deleteMoon(name);
            expect(deleted).toBeUndefined();
            await expect.poll(() => dashboardPage.findCelestial(name, type)).toBeNull();
        });
    }
});
