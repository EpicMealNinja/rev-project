import type { RegistrationPagePOM } from "../poms/registerPOM";

export interface POMs {
    registrationPage: RegistrationPagePOM;
}

export interface UserData {
    username:string,
    password:string,
    expectPass: boolean,
}