import { DashboardPagePOM } from "../poms/dashboardPOM";
import type { RegistrationPagePOM } from "../poms/registerPOM";
import type { LoginPagePOM } from "../poms/loginPOM";

export interface POMs {
    loginPage: LoginPagePOM,
    registrationPage: RegistrationPagePOM,
    dashboardPage: DashboardPagePOM,
}

export interface UserData {
    username:string,
    password:string,
    expectPass: boolean,
}

export interface PlanetData {
    planetName: string,
    imagePath?: string,
    expectPass: boolean,
}
