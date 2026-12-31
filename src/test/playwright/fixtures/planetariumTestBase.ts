import { test as base } from "@playwright/test";
import type { POMs } from "./interfaces";
import { RegistrationPagePOM } from "../poms/registerPOM"
import { DashboardPagePOM } from "../poms/dashboardPOM";
import { LoginPagePOM } from "../poms/loginPOM";


export const planetariumTest = base.extend<POMs>({
    loginPage: async ({ page }, use) => {
        const loginPOM = new LoginPagePOM(page);
        await use(loginPOM);
    },
    registrationPage: async ({ page }, use)=>{
        const registrationPOM = new RegistrationPagePOM(page);
        await use(registrationPOM);
    },
    dashboardPage: async ({ page }, use)=>{
        const dashboardPOM = new DashboardPagePOM(page);
        await use(dashboardPOM);
    }
})
