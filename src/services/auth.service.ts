import type {
    ILoginData,
    IUser,
    IRegisterData,
    IRegisteredUser
} from "../interfaces/user.interface.ts"

const API_URL = "https://tp-api-boardgames.onrender.com"

const loginUser = async (loginData: ILoginData): Promise<IUser> => {
    const response = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
    })

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al iniciar sesión")
    }

    return result.data
}

const registerUser = async (
    registerData: IRegisterData
): Promise<IRegisteredUser> => {
    const response = await fetch(`${API_URL}/users/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(registerData)
    })

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al registrar el usuario")
    }

    return result.data
}

export { loginUser, registerUser }