import { useState } from "react"
import type { SubmitEvent } from "react"
import { useNavigate } from "react-router-dom"
import { createGame } from "../services/game.service.ts"

const GameFormPage = () => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [minPlayers, setMinPlayers] = useState(1)
    const [maxPlayers, setMaxPlayers] = useState(1)
    const [playTime, setPlayTime] = useState(30)
    const [category, setCategory] = useState("")
    const [imageUrl, setImageUrl] = useState("")
    const [status, setStatus] = useState<"owned" | "wishlist">("owned")
    const [favorite, setFavorite] = useState(false)
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError("")

        const token = localStorage.getItem("token")

        if (!token) {
            setError("No hay una sesión iniciada")
            return
        }

        try {
            await createGame(
                {
                    title,
                    description,
                    minPlayers,
                    maxPlayers,
                    playTime,
                    category,
                    imageUrl,
                    status,
                    favorite
                },
                token
            )

            navigate("/games")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        }
    }

    return (
        <main className="game-form-page">
            <h1>Agregar juego</h1>

            <form className="game-form-card" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Título</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="description">Descripción</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="minPlayers">Mínimo de jugadores</label>
                    <input
                        id="minPlayers"
                        type="number"
                        min="1"
                        value={minPlayers}
                        onChange={(event) => setMinPlayers(Number(event.target.value))}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="maxPlayers">Máximo de jugadores</label>
                    <input
                        id="maxPlayers"
                        type="number"
                        min="1"
                        value={maxPlayers}
                        onChange={(event) => setMaxPlayers(Number(event.target.value))}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="playTime">Duración en minutos</label>
                    <input
                        id="playTime"
                        type="number"
                        min="1"
                        value={playTime}
                        onChange={(event) => setPlayTime(Number(event.target.value))}
                    />
                </div>

                <div>
                    <label htmlFor="category">Categoría</label>
                    <input
                        id="category"
                        type="text"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="imageUrl">URL de imagen</label>
                    <input
                        id="imageUrl"
                        type="url"
                        value={imageUrl}
                        onChange={(event) => setImageUrl(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="status">Estado</label>
                    <select
                        id="status"
                        value={status}
                        onChange={(event) =>
                            setStatus(event.target.value as "owned" | "wishlist")
                        }
                    >
                        <option value="owned">En colección</option>
                        <option value="wishlist">Wishlist</option>
                    </select>
                </div>

                <label>
                    <input
                        type="checkbox"
                        checked={favorite}
                        onChange={(event) => setFavorite(event.target.checked)}
                    />
                    Favorito
                </label>

                {error && <p>{error}</p>}

                <button type="submit">
                    Guardar juego
                </button>
            </form>
        </main>
    )
}

export { GameFormPage }