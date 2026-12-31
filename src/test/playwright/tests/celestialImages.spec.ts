import { expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';

test.describe('Planet and Moon Image Tests', () => {
    test.beforeEach(async ({ request, loginPage, dashboardPage }) => {
        expect((await request.post('http://localhost:8080/reset')).status()).toBe(200);
        await loginPage.openPage();
        await loginPage.loginUser('Batman', 'Iamthenight1939');
        await dashboardPage.openPage();
    });

    for (const type of ['planet', 'moon'] as const) {
        for (const filename of ['valid_photo.jpeg', 'valid_icon.png', 'tiger.jpg', 'animated.gif', 'document.txt', undefined]) {
            const valid = filename === undefined || /\.(jpeg|png|jpg)$/.test(filename);
            test(`${type} with ${filename ?? 'no image'}`, async ({ dashboardPage }) => {
                const name = `Image ${type}`;
                const path = filename ? `src/test/resources/images/${filename}` : undefined;
                const earth = await dashboardPage.findCelestial('Earth', 'planet');
                expect(earth).not.toBeNull();
                const message = type === 'planet'
                    ? await dashboardPage.createPlanet(name, path)
                    : await dashboardPage.createMoon(name, earth!.id, path);
                if (!valid) {
                    expect(message).toBe('Invalid file type: must be an image');
                    expect(await dashboardPage.findCelestial(name, type)).toBeNull();
                    return;
                }
                expect(message).toBeUndefined();
                await expect.poll(() => dashboardPage.findCelestial(name, type)).not.toBeNull();
                const body = await dashboardPage.findCelestial(name, type);
                if (type === 'moon') expect(body?.orbitedPlanetId).toBe(earth!.id);
                if (path) {
                    const bytes = await readFile(path);
                    expect(body?.image).toBe(`data:image/jpeg;base64,${bytes.toString('base64')}`);
                    await expect.poll(() => dashboardPage.hasLoadedImage(name, type)).toBe(true);
                }
            });
        }
    }
});
