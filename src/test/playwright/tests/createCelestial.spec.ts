import { expect } from '@playwright/test'; 
import { readFile } from 'node:fs/promises';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';
import { planetData } from '../fixtures/test-inputs';

test.describe('Create Planet Tests', ()=>{
    test.beforeEach(async ({ request, loginPage }) => {
        const response = await request.post('http://localhost:8080/reset');
        expect(response.status(), 'Start Planetarium with --environment test to enable /reset').toBe(200);

        await loginPage.openPage();
        await loginPage.loginUser('Batman', 'Iamthenight1939');
    });

    planetData.forEach(
        (planetData) => {
            const { planetName, imagePath, expectPass } = planetData;
            test(`Test Creating Planet ${planetName} with optional image ${imagePath ?? 'none'}`, async ({ dashboardPage }) => {
                await dashboardPage.openPage();
                let message = await dashboardPage.createPlanet(planetName, imagePath);

                if (expectPass) {
                    expect(message).toBeUndefined();
                    await expect.poll(async () => (await dashboardPage.findCelestial(planetName))?.name)
                        .toBe(planetName);
                    let planet = await dashboardPage.findCelestial(planetName);

                    expect(planet?.name).toBe(planetName);
                    expect(planet?.type).toBe('planet');
                    if (imagePath) {
                        const imageData = await readFile(imagePath);
                        expect(planet?.image).toBe(`data:image/jpeg;base64,${imageData.toString('base64')}`);
                    }
                    expect(planet?.orbitedPlanetId).toBeNull();
                }
                else {
                    expect(await dashboardPage.findCelestial(planetName)).toBeNull();
                    expect(message).toBe(imagePath ? 'Invalid file type: must be an image' : 'Invalid planet name');
                }
            });
    });

})

