interface IGame {
    _id: string
    title: string
    description?: string
    minPlayers: number
    maxPlayers: number
    playTime?: number | null
    category?: string
    imageUrl?: string
    status: "owned" | "wishlist"
    favorite: boolean
    owner: string
}

interface ICreateGameData {
    title: string
    description?: string
    minPlayers: number
    maxPlayers: number
    playTime?: number | null
    category?: string
    imageUrl?: string
    status: "owned" | "wishlist"
    favorite: boolean
}

interface IGameFilters {
    title?: string
    status?: "owned" | "wishlist"
    favorite?: boolean
    category?: string
    sortBy?: string
    order?: "asc" | "desc"
}

export type {
    IGame,
    ICreateGameData,
    IGameFilters
}