import { useEffect, useState } from "react"
import type { SubmitEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import {
    createGame,
    getGameById,
    updateGame
} from "../services/game.service.ts"
import { Header } from "../components/Header.tsx"

const GameFormPage = () => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [minPlayers, setMinPlayers] = useState<number | "">(1)
    const [maxPlayers, setMaxPlayers] = useState<number | "">(1)
    const [playTime, setPlayTime] = useState<number | "">(30)
    const [category, setCategory] = useState("")
    const [otherCategory, setOtherCategory] = useState("")
    const [imageUrl, setImageUrl] = useState("")
    const [status, setStatus] = useState<"owned" | "wishlist">("owned")
    const [favorite, setFavorite] = useState(false)
    const [error, setError] = useState("")

    const navigate = useNavigate()
    const { id } = useParams()
    const isEditing = Boolean(id)

    const categories = [
        "Estrategia",
        "Aventura",
        "Familiar",
        "Party",
        "Cooperativo",
        "Cartas",
        "Construcción de mazos",
        "Gestión",
        "Deducción",
        "Abstracto"
    ]

    useEffect(() => {
        const loadGame = async () => {
            if (!id) {
                return
            }

            const token = localStorage.getItem("token")

            if (!token) {
                setError("No hay una sesión iniciada")
                return
            }

            try {
                const game = await getGameById(id, token)

                setTitle(game.title)
                setDescription(game.description || "")
                setMinPlayers(game.minPlayers)
                setMaxPlayers(game.maxPlayers)
                setPlayTime(game.playTime ?? "")
                if (game.category && categories.includes(game.category)) {
                    setCategory(game.category)
                } else if (game.category) {
                    setCategory("Otro")
                    setOtherCategory(game.category)
                } else {
                    setCategory("")
                }
                setImageUrl(game.imageUrl || "")
                setStatus(game.status)
                setFavorite(game.favorite)
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                }
            }
        }

        loadGame()
    }, [id])

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError("")

        const token = localStorage.getItem("token")

        if (!token) {
            setError("No hay una sesión iniciada")
            return
        }

        if (minPlayers === "" || maxPlayers === "") {
            setError("Completá la cantidad de jugadores")
            return
        }

        try {
            const gameData = {
                title,
                description,
                minPlayers,
                maxPlayers,
                playTime: playTime === "" ? undefined : playTime,
                category: category === "Otro" ? otherCategory : category,
                imageUrl,
                status,
                favorite: status === "owned" ? favorite : false
            }

            if (isEditing && id) {
                await updateGame(id, gameData, token)
            } else {
                await createGame(gameData, token)
            }

            navigate("/games")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        }
    }

    return (
        <>
            <Header />

            <main className="game-form-page">
                <header className="game-form-header">
                    <button
                        type="button"
                        className="back-button"
                        onClick={() => navigate("/games")}
                        aria-label="Volver"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M19 12H5" />
                            <path d="M11 6l-6 6 6 6" />
                        </svg>
                    </button>

                    <div>
                        <h1>{id ? "Editar juego" : "Agregar juego"}</h1>
                        <p>
                            {id
                                ? "Modificá los datos del juego."
                                : "Completá los datos del juego."}
                        </p>
                    </div>
                </header>

                <form className="game-form-card" onSubmit={handleSubmit}>
                    <p className="required-fields-note">
                        <span className="required-mark">*</span> Campos obligatorios
                    </p>
                    <div className="game-form-grid">
                        <div className="game-form-column">
                            <div>
                                <label htmlFor="title">
                                    Título <span className="required-mark">*</span>
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    placeholder="Ej: Ark Nova"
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
                                    placeholder="Breve descripción del juego..."
                                    onChange={(event) => setDescription(event.target.value)}
                                />
                            </div>

                            <div>
                                <label htmlFor="imageUrl">URL de imagen</label>
                                <input
                                    id="imageUrl"
                                    type="url"
                                    placeholder="https://..."
                                    value={imageUrl}
                                    onChange={(event) => setImageUrl(event.target.value)}
                                />
                            </div>
                        </div>

                        <div className="game-form-column">
                            <div>
                                <label htmlFor="minPlayers">
                                    Mínimo de jugadores <span className="required-mark">*</span>
                                </label>
                                <input
                                    id="minPlayers"
                                    type="number"
                                    min="1"
                                    placeholder="Ej: 1"
                                    value={minPlayers}
                                    onChange={(event) =>
                                        setMinPlayers(
                                            event.target.value === ""
                                                ? ""
                                                : Number(event.target.value)
                                        )
                                    }
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="maxPlayers">
                                    Máximo de jugadores <span className="required-mark">*</span>
                                </label>
                                <input
                                    id="maxPlayers"
                                    type="number"
                                    min="1"
                                    placeholder="Ej: 4"
                                    value={maxPlayers}
                                    onChange={(event) =>
                                        setMaxPlayers(
                                            event.target.value === ""
                                                ? ""
                                                : Number(event.target.value)
                                        )
                                    }
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="playTime">Duración en minutos</label>
                                <input
                                    id="playTime"
                                    type="number"
                                    min="1"
                                    placeholder="Ej: 60"
                                    value={playTime}
                                    onChange={(event) =>
                                        setPlayTime(
                                            event.target.value === ""
                                                ? ""
                                                : Number(event.target.value)
                                        )
                                    }
                                />
                            </div>

                            <div>
                                <label htmlFor="category">Categoría</label>

                                <select
                                    id="category"
                                    value={category}
                                    onChange={(event) => setCategory(event.target.value)}
                                >
                                    <option value="">Seleccioná una categoría</option>
                                    <option value="Estrategia">Estrategia</option>
                                    <option value="Aventura">Aventura</option>
                                    <option value="Familiar">Familiar</option>
                                    <option value="Party">Party</option>
                                    <option value="Cooperativo">Cooperativo</option>
                                    <option value="Cartas">Cartas</option>
                                    <option value="Construcción de mazos">Construcción de mazos</option>
                                    <option value="Gestión">Gestión</option>
                                    <option value="Deducción">Deducción</option>
                                    <option value="Abstracto">Abstracto</option>
                                    <option value="Otro">Otro</option>
                                </select>

                                {category === "Otro" && (
                                    <input
                                        type="text"
                                        placeholder="Escribí la categoría"
                                        value={otherCategory}
                                        onChange={(event) => setOtherCategory(event.target.value)}
                                    />
                                )}
                            </div>

                            <div>
                                <label>Estado</label>

                                <div className="status-options">
                                    <label>
                                        <input
                                            type="radio"
                                            name="status"
                                            value="owned"
                                            checked={status === "owned"}
                                            onChange={() => setStatus("owned")}
                                        />
                                        En mi colección
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="status"
                                            value="wishlist"
                                            checked={status === "wishlist"}
                                            onChange={() => {
                                                setStatus("wishlist")
                                                setFavorite(false)
                                            }}
                                        />
                                        En mi wishlist
                                    </label>
                                </div>
                            </div>

                            {status === "owned" && (
                                <label className="favorite-option">
                                    <input
                                        type="checkbox"
                                        checked={favorite}
                                        onChange={(event) =>
                                            setFavorite(event.target.checked)
                                        }
                                    />
                                    Favorito
                                </label>
                            )}
                        </div>
                    </div>

                    {error && (
                        <p className="form-error">
                            {error}
                        </p>
                    )}

                    <div className="game-form-actions">
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => navigate("/games")}
                        >
                            Cancelar
                        </button>

                        <button type="submit">
                            {isEditing ? "Guardar cambios" : "Guardar juego"}
                        </button>
                    </div>
                </form>
            </main>
        </>
    )
}

export { GameFormPage }