import type { Dialog, Locator, Page } from "@playwright/test";

export class LoginPagePOM {
    private readonly url = "http://localhost:8080/";

    private usernameBox: Locator;
    private passwordBox: Locator;
    private loginButton: Locator;
    private registerLink: Locator;

    constructor(private page: Page) {
        this.usernameBox = page.getByPlaceholder('Username');
        this.passwordBox = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.registerLink = page.getByRole('link', { name: 'Create an Account' });
    }

    async openPage() {
        await this.page.goto(this.url);
    }

    async gotoRegister() {
        await this.registerLink.click();
    }

    async loginUser(username: string, password: string): Promise<string | null> {
        await this.usernameBox.fill(username);
        await this.passwordBox.fill(password);

        let resolveDialog: (message: string) => void;
        const dialogMessage = new Promise<string>(resolve => { resolveDialog = resolve; });
        const handleDialog = async (dialog: Dialog) => {
            const message = dialog.message();
            await dialog.dismiss();
            resolveDialog(message);
        };
        this.page.on('dialog', handleDialog);
        try {
            const [response] = await Promise.all([
                this.page.waitForResponse(response =>
                    new URL(response.url()).pathname === '/login' && response.request().method() === 'POST'),
                this.loginButton.click()
            ]);
            if (response.ok()) {
                await this.page.waitForURL('**/planetarium');
                return null;
            }
            return await dialogMessage;
        } finally {
            this.page.off('dialog', handleDialog);
        }
    }
}
