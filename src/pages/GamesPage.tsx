import { useEffect, useState } from "react"
import type { IGame } from "../interfaces/game.interface.ts"
import { getGames } from "../services/game.service.ts"

const GamesPage = () => {
    const [games, setGames] = useState<IGame[]>([])
    const [error, setError] = useState("")

    useEffect(() => {
        const loadGames = async () => {
            const token = localStorage.getItem("token")

            if (!token) {
                setError("No hay una sesión iniciada")
                return
            }

            try {
                const gamesData = await getGames(token)
                setGames(gamesData)
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                }
            }
        }

        loadGames()
    }, [])

    return (
        <main>
            <h1>Mis juegos</h1>

            {error && <p>{error}</p>}

            {games.length === 0 && !error && (
                <p>No tenés juegos cargados.</p>
            )}

            {games.map((game) => (
                <article key={game._id}>
                    <h2>{game.title}</h2>
                    <p>{game.description}</p>
                </article>
            ))}
        </main>
    )
}

export { GamesPage }