import type { Locator, Page } from "@playwright/test";

export type Celestial = {
    type: 'planet' | 'moon';
    id: number;
    name: string;
    orbitedPlanetId: number | null;
    image: string | null;
};

export class DashboardPagePOM {
    private readonly url = "http://localhost:8080/planetarium"

    private celestialBodySelector : Locator;
    private deleteInput: Locator;
    private deleteButton: Locator;
    private createPlanetInput: Locator;
    private planetImageInput: Locator;
    private createPlanetButton: Locator;
    private createMoonInput: Locator;
    private planetOrbitInput: Locator;
    private moonImageInput: Locator;
    private createMoonButton: Locator
    private planetMoonList: Locator;

    constructor(private page: Page) {
        this.celestialBodySelector = this.page.locator('#locationSelect');
        this.deleteInput = this.page.getByPlaceholder('name for celestial body to be deleted');
        this.deleteButton = this.page.getByRole('button', {name: 'Delete'})
        this.createPlanetInput = this.page.getByPlaceholder('Enter Planet Name');
        this.planetImageInput = this.page.locator('#planetImageInput');
        this.createPlanetButton = this.page.getByRole('button', {name: 'Submit Planet'});
        this.createMoonInput = this.page.getByPlaceholder('Enter Moon Name');
        this.planetOrbitInput = this.page.getByPlaceholder('Enter Orbited Planet Id');
        this.moonImageInput = this.page.locator('#moonImageInput');
        this.createMoonButton = this.page.getByRole('button', {name: 'Submit Moon'});
        this.planetMoonList = this.page.locator('#celestialTable tr').filter({ has: this.page.locator('td') });
    } 

    async openPage() {
        await this.page.goto(this.url);
    }
    
    async createPlanet(name: string, imagePath?: string) {
        await this.celestialBodySelector.selectOption('planet');

        await this.createPlanetInput.fill(name);
        if (imagePath) {
            await this.planetImageInput.setInputFiles(imagePath);
        }

        await this.createPlanetButton.click();
    }
    
    async createMoon(name: string, orbits: number, imagePath?: string) {
        await this.celestialBodySelector.selectOption('moon');

        await this.createMoonInput.fill(name);
        await this.planetOrbitInput.fill(orbits.toString());
        if (imagePath) {
            await this.moonImageInput.setInputFiles(imagePath);
        }

        await this.createMoonButton.click();
    }

    async deletePlanet(name: string) {
        await this.celestialBodySelector.selectOption('planet');
        await this.deleteInput.fill(name);
        await this.deleteButton.click();
    }

    async deleteMoon(name: string) {
        await this.celestialBodySelector.selectOption('moon');
        await this.deleteInput.fill(name);
        await this.deleteButton.click();
    }
    
    async findCelestial(name: string): Promise<Celestial | null> {
        for (const row of await this.planetMoonList.all()) {
            const cells = row.locator('td');
            const rowName = (await cells.nth(2).innerText()).trim();
            if (rowName !== name) continue;

            const type = (await cells.nth(0).innerText()).trim();
            if (type !== 'planet' && type !== 'moon') continue;

            const image = row.locator('img');
            return {
                type,
                id: Number(await cells.nth(1).innerText()),
                name: rowName,
                orbitedPlanetId: type === 'moon' ? Number(await cells.nth(3).innerText()) : null,
                image: await image.count() ? await image.getAttribute('src') : null
            };
        }
        return null;
    }
}
