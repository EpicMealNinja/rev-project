import { expect } from '@playwright/test';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';

test.describe('Celestial Naming Tests', () => {
    test.beforeEach(async ({ request, loginPage, dashboardPage }) => {
        expect((await request.post('http://localhost:8080/reset')).status()).toBe(200);
        await loginPage.openPage();
        await loginPage.loginUser('Batman', 'Iamthenight1939');
        await dashboardPage.openPage();
    });

    for (const type of ['planet', 'moon'] as const) {
        const title = type === 'planet' ? 'Planet' : 'Moon';
        const cases = [
            { name: 'j', valid: true },
            { name: `Happy ${type} long name 123456`.slice(0, 30), valid: true },
            { name: `${title}_123`, valid: true },
            { name: `${title}-123`, valid: true },
            { name: `${title} 123`, valid: true },
            { name: `${title.toUpperCase()}_name-123`, valid: true },
            { name: '', valid: false },
            { name: `Sad ${type} name too long 123456789`, valid: false },
            { name: `${title}!`, valid: false },
            { name: `${title}@123`, valid: false },
        ];
        for (const [index, { name, valid }] of cases.entries()) {
            test(`${type} name case ${index + 1}`, async ({ dashboardPage }) => {
                const earth = await dashboardPage.findCelestial('Earth', 'planet');
                const message = type === 'planet'
                    ? await dashboardPage.createPlanet(name)
                    : await dashboardPage.createMoon(name, earth!.id);
                if (valid) {
                    expect(message).toBeUndefined();
                    await expect.poll(() => dashboardPage.findCelestial(name, type)).not.toBeNull();
                } else {
                    expect(message).toBe(`Invalid ${type} name`);
                    expect(await dashboardPage.findCelestial(name, type)).toBeNull();
                }
            });
        }

        const reserved = type === 'planet' ? ['Earth', 'Mars'] : ['Luna', 'Titan'];
        for (const name of reserved) {
            test(`Reject reserved ${type} name ${name}`, async ({ dashboardPage }) => {
                const earth = await dashboardPage.findCelestial('Earth', 'planet');
                const message = type === 'planet'
                    ? await dashboardPage.createPlanet(name)
                    : await dashboardPage.createMoon(name, earth!.id);
                expect(message).toBe(`Invalid ${type} name`);
            });
        }

        test(`A different user cannot reuse a ${type} name`, async ({ loginPage, dashboardPage }) => {
            const earth = await dashboardPage.findCelestial('Earth', 'planet');
            const created = type === 'planet'
                ? await dashboardPage.createPlanet('Kepler')
                : await dashboardPage.createMoon('Europa', earth!.id);
            expect(created).toBeUndefined();
            const name = type === 'planet' ? 'Kepler' : 'Europa';
            await expect.poll(() => dashboardPage.findCelestial(name, type)).not.toBeNull();
            await dashboardPage.logout();
            await loginPage.loginUser('Superman', 'Iamop1938');
            await dashboardPage.openPage();
            const mars = await dashboardPage.findCelestial('Mars', 'planet');
            const duplicate = type === 'planet'
                ? await dashboardPage.createPlanet(name)
                : await dashboardPage.createMoon(name, mars!.id);
            expect(duplicate).toBe(`Invalid ${type} name`);
        });
    }

    test('Moons retain their selected planet ownership', async ({ dashboardPage }) => {
        const earth = await dashboardPage.findCelestial('Earth', 'planet');
        const mars = await dashboardPage.findCelestial('Mars', 'planet');
        expect(earth).not.toBeNull();
        expect(mars).toBeNull();
        expect(await dashboardPage.createMoon('Owned Moon', earth!.id)).toBeUndefined();
        await expect.poll(() => dashboardPage.findCelestial('Owned Moon', 'moon')).not.toBeNull();
        const moon = await dashboardPage.findCelestial('Owned Moon', 'moon');
        expect(moon?.orbitedPlanetId).toBe(earth!.id);
        expect(moon?.orbitedPlanetId).not.toBe(2);
    });

    test('Planets and moons belong to their respective users and planets', async ({ loginPage, dashboardPage }) => {
        const earth = await dashboardPage.findCelestial('Earth', 'planet');
        const luna = await dashboardPage.findCelestial('Luna', 'moon');
        expect(earth?.ownerId).toBe(1);
        expect(luna?.ownerId).toBe(earth?.id);
        await dashboardPage.logout();
        await loginPage.loginUser('Superman', 'Iamop1938');
        await dashboardPage.openPage();
        const mars = await dashboardPage.findCelestial('Mars', 'planet');
        const titan = await dashboardPage.findCelestial('Titan', 'moon');
        expect(mars?.ownerId).toBe(2);
        expect(titan?.ownerId).toBe(mars?.id);
        expect(mars?.ownerId).not.toBe(earth?.ownerId);
        expect(titan?.ownerId).not.toBe(earth?.id);
    });
});
