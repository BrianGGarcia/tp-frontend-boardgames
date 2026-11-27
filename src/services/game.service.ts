import type { IGame } from "../interfaces/game.interface.ts"

const API_URL = "https://tp-api-boardgames.onrender.com"

const getGames = async (token: string): Promise<IGame[]> => {
    const response = await fetch(`${API_URL}/games`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al obtener los juegos")
    }

    return result.data
}

export { getGames }