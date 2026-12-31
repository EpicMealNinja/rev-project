import type { UserData } from "./interfaces";

export const registrationData: (UserData & { expectedMessage: string })[] = [
    {
        username: 'U_3r-',
        password: 'Pass5',
        expectPass: true,
        expectedMessage: 'Account created successfully',
    },
    {
        username: 'U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-',
        password: 'Pass5',
        expectPass: true,
        expectedMessage: 'Account created successfully',
    },
    {
        username: 'U_3r',
        password: 'Pass5',
        expectPass: false,
        expectedMessage: 'Invalid username',
    },
    {
        username: 'U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-c',
        password: 'Pass5',
        expectPass: false,
        expectedMessage: 'Invalid username',
    },
    {
        username: 'U_3r/',
        password: 'Pass5',
        expectPass: false,
        expectedMessage: 'Invalid username',
    },
    {
        username: '4_3rdgfds',
        password: 'Pass5',
        expectPass: false,
        expectedMessage: 'Invalid username',
    },
    {
        username: 'Username',
        password: 'Pass5',
        expectPass: true,
        expectedMessage: 'Account created successfully',
    },
    {
        username: 'Username',
        password: 'Pass5Pass5Pass5Pass5Pass5Pass5',
        expectPass: true,
        expectedMessage: 'Account created successfully',
    },
    {
        username: 'Username',
        password: '5ass',
        expectPass: false,
        expectedMessage: 'Invalid password',
    },
    {
        username: 'Username',
        password: '5Pass5Pass5Pass5Pass5Pass5',
        expectPass: false,
        expectedMessage: 'Invalid password',
    },
    {
        username: 'Username',
        password: 'Pass5Pass5Pass5Pass5Pass5000000',
        expectPass: false,
        expectedMessage: 'Invalid password',
    },
    {
        username: 'Username',
        password: 'Uddrd',
        expectPass: false,
        expectedMessage: 'Invalid password',
    },
]

export const loginData: UserData[] = [
    {
        username: 'Batman',
        password: 'Iamthenight1939',
        expectPass: true,
    },
    {
        username: 'Superman',
        password: 'Iamop1938',
        expectPass: true,
    },
    {
        username: 'Batman',
        password: 'Iamop1938',
        expectPass: false,
    },
    {
        username: 'Superman',
        password: '',
        expectPass: false,
    },
    {
        username: 'Batman',
        password: 'password',
        expectPass: false,
    },
    {
        username: 'cbzoozoom7',
        password: 'Iamthenight1939',
        expectPass: false,
    },
    {
        username: 'EricTrainingRev',
        password: 'validPassword123',
        expectPass: false,
    },
]
