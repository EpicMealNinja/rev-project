import type { PlanetData, UserData } from "./interfaces";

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

export const planetData: PlanetData[] = [
    {
        planetName: 'j',
        imagePath: undefined,
        expectPass: true,
    },
    {
        planetName: 'Happy planet long name-55_281A',
        imagePath: undefined,
        expectPass: true,
    },
    {
        planetName: '',
        imagePath: undefined,
        expectPass: false,
    },
    {
        planetName: 'Sad planet name too long 123456',
        imagePath: undefined,
        expectPass: false,
    },
    {
        planetName: 'Mars',
        imagePath: undefined,
        expectPass: false,
    },
    {
        planetName: 'Planet',
        imagePath: 'src/test/resources/images/valid_icon.png',
        expectPass: true,
    },
    {
        planetName: 'Planet',
        imagePath: 'src/test/resources/images/valid_photo.jpeg',
        expectPass: true,
    },
    {
        planetName: 'Planet',
        imagePath: 'src/test/resources/images/animated.gif',
        expectPass: false,
    },
    {
        planetName: 'Planet',
        imagePath: 'src/test/resources/images/document.txt',
        expectPass: false,
    },
]
