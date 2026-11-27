interface IGame {
    _id: string
    title: string
    description?: string
    minPlayers: number
    maxPlayers: number
    playTime?: number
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
    playTime?: number
    category?: string
    imageUrl?: string
    status: "owned" | "wishlist"
    favorite: boolean
}

export type { IGame, ICreateGameData }