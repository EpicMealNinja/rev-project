import type { Dialog, Locator, Page } from "@playwright/test";

export class RegistrationPagePOM {
    private readonly url = "http://localhost:8080/register";
    private usernameBox: Locator;
    private passwordBox: Locator;
    private createButton: Locator;
    private loginPageButton: Locator;

    constructor(private page: Page) {
        this.usernameBox = page.getByPlaceholder('Username');
        this.passwordBox = page.getByPlaceholder('Password');
        this.createButton = page.getByRole('button', { name: 'Create' });
        this.loginPageButton = page.getByRole('link', { name: 'login' });
    }

    async openPage() {
        await this.page.goto(this.url);
    }

    async gotoLogin() {
        await this.loginPageButton.click();
    }

    async registerUser(username: string, password: string) {
        await this.usernameBox.fill(username);
        await this.passwordBox.fill(password);
        const dialogPromise = this.page.waitForEvent('dialog').then(async (dialog: Dialog) => {
            const message = dialog.message();
            await dialog.dismiss();
            return message;
        });
        const [message] = await Promise.all([dialogPromise, this.createButton.click()]);
        return message;
    }

}
