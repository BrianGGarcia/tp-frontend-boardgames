import type {
    IGame,
    ICreateGameData,
    IGameFilters
} from "../interfaces/game.interface.ts"

const API_URL = "https://tp-api-boardgames.onrender.com"

const handleUnauthorized = (response: Response) => {
    if (response.status === 401) {
        localStorage.removeItem("token")
        window.location.href = "/"
    }
}

const getGames = async (
    token: string,
    filters: IGameFilters = {}
): Promise<IGame[]> => {
    const params = new URLSearchParams()

    if (filters.title) {
        params.append("title", filters.title)
    }

    if (filters.status) {
        params.append("status", filters.status)
    }

    if (filters.favorite !== undefined) {
        params.append("favorite", String(filters.favorite))
    }

    if (filters.category) {
        params.append("category", filters.category)
    }

    if (filters.sortBy) {
        params.append("sortBy", filters.sortBy)
    }

    if (filters.order) {
        params.append("order", filters.order)
    }

    const query = params.toString()

    const response = await fetch(
        `${API_URL}/games${query ? `?${query}` : ""}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )

    handleUnauthorized(response)

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al obtener los juegos")
    }

    return result.data
}

const getGameById = async (
    id: string,
    token: string
): Promise<IGame> => {
    const response = await fetch(`${API_URL}/games/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    handleUnauthorized(response)

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al obtener el juego")
    }

    return result.data
}

const createGame = async (
    gameData: ICreateGameData,
    token: string
): Promise<IGame> => {
    const response = await fetch(`${API_URL}/games`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(gameData)
    })

    handleUnauthorized(response)

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al crear el juego")
    }

    return result.data
}

const updateGame = async (
    id: string,
    gameData: Partial<ICreateGameData>,
    token: string
): Promise<IGame> => {
    const response = await fetch(`${API_URL}/games/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(gameData)
    })

    handleUnauthorized(response)

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al actualizar el juego")
    }

    return result.data
}

const deleteGame = async (
    id: string,
    token: string
): Promise<void> => {
    const response = await fetch(`${API_URL}/games/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    handleUnauthorized(response)

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.error || "Error al eliminar el juego")
    }
}

export {
    getGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame
}