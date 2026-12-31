import type { Dialog, Locator, Page, Response } from "@playwright/test";

export type Celestial = {
    type: 'planet' | 'moon';
    id: number;
    name: string;
    ownerId: number;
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
        const loaded = this.page.waitForResponse(response =>
            /\/planetarium\/user\/[^/]+\/moon$/.test(new URL(response.url()).pathname) &&
            response.request().method() === 'GET');
        await this.page.goto(this.url);
        await (await loaded).finished();
        await this.page.evaluate(() => new Promise<void>(resolve =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    }

    async openWithoutLogin() {
        await this.page.goto(this.url);
    }

    async logout() {
        await this.page.getByRole('button', { name: 'Logout' }).click();
        await this.page.waitForURL('http://localhost:8080/');
    }

    async greeting() {
        return await this.page.locator('#greeting').innerText();
    }

    private async submitWithAlert(button: Locator, method: 'POST' | 'DELETE' = 'POST'): Promise<string | undefined> {
        let timer: ReturnType<typeof setTimeout>;
        let onDialog: (dialog: Dialog) => void;
        let onResponse: (response: Response) => void;
        let onPageError: (error: Error) => void;
        const result = new Promise<string | undefined>((resolve, reject) => {
            onDialog = async dialog => {
                try {
                    const message = dialog.message();
                    await dialog.dismiss();
                    resolve(message);
                } catch (error) {
                    reject(error);
                }
            };
            onResponse = response => {
                if (response.request().method() === method &&
                    new URL(response.url()).pathname.startsWith('/planetarium/') &&
                    response.status() === (method === 'POST' ? 201 : 204)) {
                    resolve(undefined);
                }
            };
            onPageError = error => {
                if (error.message === 'Invalid file type: must be an image' || error.message === 'Failed to read file') {
                    resolve(error.message);
                } else {
                    reject(error);
                }
            };
            this.page.on('dialog', onDialog);
            this.page.on('response', onResponse);
            this.page.on('pageerror', onPageError);
            timer = setTimeout(() => reject(new Error('Timed out waiting for dashboard action')), 30000);
        });
        try {
            const [, message] = await Promise.all([button.click(), result]);
            return message;
        } finally {
            clearTimeout(timer!);
            this.page.off('dialog', onDialog!);
            this.page.off('response', onResponse!);
            this.page.off('pageerror', onPageError!);
        }
    }
    
    async createPlanet(name: string, imagePath?: string) {
        await this.celestialBodySelector.selectOption('planet');

        await this.createPlanetInput.fill(name);
        if (imagePath) {
            await this.planetImageInput.setInputFiles(imagePath);
        }

        return await this.submitWithAlert(this.createPlanetButton);
    }
    
    async createMoon(name: string, orbits: number, imagePath?: string) {
        await this.celestialBodySelector.selectOption('moon');

        await this.createMoonInput.fill(name);
        await this.planetOrbitInput.fill(orbits.toString());
        if (imagePath) {
            await this.moonImageInput.setInputFiles(imagePath);
        }

        return await this.submitWithAlert(this.createMoonButton);
    }

    async deletePlanet(name: string) {
        await this.celestialBodySelector.selectOption('planet');
        await this.deleteInput.fill(name);
        return await this.submitWithAlert(this.deleteButton, 'DELETE');
    }

    async deleteMoon(name: string) {
        await this.celestialBodySelector.selectOption('moon');
        await this.deleteInput.fill(name);
        return await this.submitWithAlert(this.deleteButton, 'DELETE');
    }
    
    async findCelestial(name: string, expectedType?: 'planet' | 'moon'): Promise<Celestial | null> {
        for (const row of await this.planetMoonList.all()) {
            const cells = row.locator('td');
            const rowName = (await cells.nth(2).innerText()).trim();
            if (rowName !== name) continue;

            const type = (await cells.nth(0).innerText()).trim();
            if (type !== 'planet' && type !== 'moon') continue;
            if (expectedType && type !== expectedType) continue;

            const image = row.locator('img');
            return {
                type,
                id: Number(await cells.nth(1).innerText()),
                name: rowName,
                ownerId: Number(await cells.nth(3).innerText()),
                orbitedPlanetId: type === 'moon' ? Number(await cells.nth(3).innerText()) : null,
                image: await image.count() ? await image.getAttribute('src') : null
            };
        }
        return null;
    }

    async hasLoadedImage(name: string, type: 'planet' | 'moon') {
        const row = this.planetMoonList.filter({ has: this.page.getByRole('cell', { name, exact: true }) })
            .filter({ has: this.page.getByRole('cell', { name: type, exact: true }) });
        const image = row.locator('img');
        if (!await image.count()) return false;
        return await image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0);
    }
}
