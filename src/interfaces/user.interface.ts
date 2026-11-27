interface ILoginData {
    email: string
    password: string
}

interface IUser {
    id: string
    name: string
    email: string
    token: string
}

interface IRegisterData {
    name: string
    email: string
    password: string
}

interface IRegisteredUser {
    id: string
    name: string
    email: string
}

export type {
    ILoginData,
    IUser,
    IRegisterData,
    IRegisteredUser
}