import { test as base } from "@playwright/test";
import type { POMs } from "./interfaces";
import { RegistrationPagePOM } from "../poms/registerPOM"


export const planetariumTest = base.extend<POMs>({
    registrationPage: async ({ page }, use)=>{
        const registrationPOM = new RegistrationPagePOM(page);
        await use(registrationPOM)
    }
})