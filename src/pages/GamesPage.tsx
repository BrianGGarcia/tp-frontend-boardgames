import { useEffect, useState } from "react"
import type { IGame } from "../interfaces/game.interface.ts"
import { deleteGame, getGames } from "../services/game.service.ts"
import { Link } from "react-router-dom"

const GamesPage = () => {
    const [games, setGames] = useState<IGame[]>([])
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [status, setStatus] = useState<"" | "owned" | "wishlist">("")
    const [favoriteOnly, setFavoriteOnly] = useState(false)
    const [sortBy, setSortBy] = useState("title")
    const [order, setOrder] = useState<"asc" | "desc">("asc")

    useEffect(() => {
        const loadGames = async () => {
            const token = localStorage.getItem("token")

            if (!token) {
                setError("No hay una sesión iniciada")
                return
            }

            try {
                setError("")

                const gamesData = await getGames(token, {
                    title: search || undefined,
                    status: status || undefined,
                    favorite: favoriteOnly ? true : undefined,
                    sortBy,
                    order
                })

                setGames(gamesData)
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                }
            }
        }

        loadGames()
    }, [search, status, favoriteOnly, sortBy, order])

    const handleDelete = async (game: IGame) => {
        const confirmed = window.confirm(
            `¿Seguro que querés eliminar "${game.title}"?`
        )

        if (!confirmed) {
            return
        }

        const token = localStorage.getItem("token")

        if (!token) {
            setError("No hay una sesión iniciada")
            return
        }

        try {
            await deleteGame(game._id, token)

            setGames((currentGames) =>
                currentGames.filter(
                    (currentGame) => currentGame._id !== game._id
                )
            )
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        window.location.href = "/"
    }

    return (
        <main className="games-page">
            <header className="games-header">
                <div>
                    <p className="games-subtitle">Mi colección</p>
                    <h1>Mis juegos</h1>
                </div>

                <div className="games-header-actions">
                    <Link
                        to="/games/new"
                        className="primary-button add-game-button"
                    >
                        + Agregar juego
                    </Link>

                    <button
                        type="button"
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Cerrar sesión
                    </button>
                </div>
            </header>

            <section className="games-filters">
                <input
                    type="text"
                    placeholder="Buscar por título..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <select
                    value={status}
                    onChange={(event) =>
                        setStatus(
                            event.target.value as
                            | ""
                            | "owned"
                            | "wishlist"
                        )
                    }
                >
                    <option value="">Todos</option>
                    <option value="owned">En colección</option>
                    <option value="wishlist">Wishlist</option>
                </select>

                <label className="favorite-filter">
                    <input
                        type="checkbox"
                        checked={favoriteOnly}
                        onChange={(event) =>
                            setFavoriteOnly(event.target.checked)
                        }
                    />
                    Solo favoritos
                </label>

                <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                >
                    <option value="title">Nombre</option>
                    <option value="playTime">Duración</option>
                    <option value="minPlayers">Jugadores</option>
                </select>

                <select
                    value={order}
                    onChange={(event) =>
                        setOrder(
                            event.target.value as "asc" | "desc"
                        )
                    }
                >
                    <option value="asc">Ascendente</option>
                    <option value="desc">Descendente</option>
                </select>
            </section>

            {error && (
                <p className="games-message form-error">
                    {error}
                </p>
            )}

            {games.length === 0 && !error && (
                <p className="games-message">
                    No se encontraron juegos.
                </p>
            )}

            <section className="games-grid">
                {games.map((game) => (
                    <article
                        className="game-card"
                        key={game._id}
                    >
                        <div className="game-cover">
                            {game.imageUrl ? (
                                <img
                                    src={game.imageUrl}
                                    alt={`Portada de ${game.title}`}
                                />
                            ) : (
                                <span>🎲</span>
                            )}
                        </div>

                        <div className="game-card-content">
                            <div className="game-card-title">
                                <h2>{game.title}</h2>

                                {game.favorite && (
                                    <span title="Favorito">
                                        ★
                                    </span>
                                )}
                            </div>

                            <p className="game-description">
                                {game.description}
                            </p>

                            <div className="game-info">
                                <span>
                                    👥 {game.minPlayers}-{game.maxPlayers}
                                </span>

                                {game.playTime && (
                                    <span>
                                        ⏱️ {game.playTime} min
                                    </span>
                                )}
                            </div>

                            {game.category && (
                                <div className="game-category">
                                    🏷️ {game.category}
                                </div>
                            )}

                            <div className="game-card-footer">
                                <span className="game-status">
                                    {game.status === "owned"
                                        ? "En colección"
                                        : "Wishlist"}
                                </span>

                                <div className="game-actions">
                                    <Link
                                        to={`/games/${game._id}/edit`}
                                        className="edit-game-link"
                                    >
                                        Editar
                                    </Link>

                                    <button
                                        type="button"
                                        className="delete-game-button"
                                        onClick={() =>
                                            handleDelete(game)
                                        }
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    )
}

export { GamesPage }