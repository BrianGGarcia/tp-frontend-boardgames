import { useEffect, useState } from "react"
import type { IGame } from "../interfaces/game.interface.ts"
import {
    deleteGame,
    getGames,
    updateGame
} from "../services/game.service.ts"
import { Link, useSearchParams } from "react-router-dom"
import { Header } from "../components/Header.tsx"

import abstractoImg from "../assets/abstracto.png"
import aventuraImg from "../assets/aventura.png"
import cartasImg from "../assets/cartas.png"
import construccionMazosImg from "../assets/construccion-de-mazos.png"
import cooperativoImg from "../assets/cooperativo.png"
import deduccionImg from "../assets/deduccion.png"
import estrategiaImg from "../assets/estrategia.png"
import familiarImg from "../assets/familiar.png"
import gestionImg from "../assets/gestion.png"
import otroImg from "../assets/otro.png"
import partyImg from "../assets/party.png"


const categoryImages: Record<string, string> = {
    abstracto: abstractoImg,
    aventura: aventuraImg,
    cartas: cartasImg,
    "construccion de mazos": construccionMazosImg,
    cooperativo: cooperativoImg,
    deduccion: deduccionImg,
    estrategia: estrategiaImg,
    familiar: familiarImg,
    gestion: gestionImg,
    party: partyImg
}


const normalizeCategory = (category?: string) => {
    return category
        ?.trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
}


const getCategoryImage = (category?: string) => {
    const normalizedCategory = normalizeCategory(category)

    if (!normalizedCategory) {
        return otroImg
    }

    return categoryImages[normalizedCategory] ?? otroImg
}


const getGameImage = (game: IGame) => {
    if (game.imageUrl?.trim()) {
        return game.imageUrl
    }

    return getCategoryImage(game.category)
}


const GamesPage = () => {
    const [games, setGames] = useState<IGame[]>([])
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [status, setStatus] = useState<
        "" | "owned" | "wishlist" | "favorite"
    >("")
    const [sortBy, setSortBy] = useState("title")
    const [order, setOrder] = useState<"asc" | "desc">("asc")
    const [expandedGameId, setExpandedGameId] = useState<string | null>(null)
    const [category, setCategory] = useState("")
    const [searchParams] = useSearchParams()

    useEffect(() => {
        const urlStatus = searchParams.get("status")
        const urlFavorite = searchParams.get("favorite")

        if (urlStatus === "wishlist") {
            setStatus("wishlist")
            return
        }

        if (urlStatus === "owned") {
            setStatus("owned")
            return
        }

        if (urlFavorite === "true") {
            setStatus("favorite")
            return
        }

        setStatus("")
    }, [searchParams])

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
                    status:
                        status === "owned" || status === "wishlist"
                            ? status
                            : undefined,
                    favorite:
                        status === "favorite"
                            ? true
                            : undefined,
                    category: category || undefined,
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
    }, [search, status, category, sortBy, order])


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


    const handleToggleFavorite = async (game: IGame) => {
        const token = localStorage.getItem("token")

        if (!token) {
            setError("No hay una sesión iniciada")
            return
        }

        try {
            const newFavorite = !game.favorite

            await updateGame(
                game._id,
                {
                    favorite: newFavorite
                },
                token
            )

            setGames((currentGames) => {
                if (status === "favorite" && !newFavorite) {
                    return currentGames.filter(
                        (currentGame) => currentGame._id !== game._id
                    )
                }

                return currentGames.map((currentGame) =>
                    currentGame._id === game._id
                        ? {
                            ...currentGame,
                            favorite: newFavorite
                        }
                        : currentGame
                )
            })
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        }
    }


    return (
        <>
            <Header />

            <main className="games-page">

                <section className="games-title-section">
                    <div className="games-title-content">
                        <div className="games-title-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 2.5 3 7.5 12 12.5 21 7.5 12 2.5Z" />
                                <path d="M3 11.5 12 16.5 21 11.5" />
                                <path d="M3 15.5 12 20.5 21 15.5" />
                            </svg>
                        </div>

                        <div>
                            <h1>Mis juegos</h1>
                            <p>Gestioná tu colección de juegos de mesa.</p>
                        </div>
                    </div>

                    <Link
                        to="/games/new"
                        className="primary-button add-game-button"
                    >
                        <span className="add-game-plus">+</span>
                        Agregar juego
                    </Link>
                </section>


                <section className="games-filters">
                    <div className="search-filter">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m16 16 5 5" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Buscar por título..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>


                    <select
                        value={status}
                        onChange={(event) =>
                            setStatus(
                                event.target.value as
                                | ""
                                | "owned"
                                | "wishlist"
                                | "favorite"
                            )
                        }
                    >
                        <option value="">Estado: Todos</option>
                        <option value="owned">Estado: En colección</option>
                        <option value="wishlist">Estado: Wishlist</option>
                        <option value="favorite">Estado: Favoritos</option>
                    </select>


                    <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    >
                        <option value="">Categoría: Todas</option>
                        <option value="Estrategia">Categoría: Estrategia</option>
                        <option value="Aventura">Categoría: Aventura</option>
                        <option value="Familiar">Categoría: Familiar</option>
                        <option value="Party">Categoría: Party</option>
                        <option value="Cooperativo">
                            Categoría: Cooperativo
                        </option>
                        <option value="Cartas">Categoría: Cartas</option>
                        <option value="Construcción de mazos">
                            Categoría: Construcción de mazos
                        </option>
                        <option value="Gestión">Categoría: Gestión</option>
                        <option value="Deducción">Categoría: Deducción</option>
                        <option value="Abstracto">Categoría: Abstracto</option>
                    </select>


                    <select
                        value={`${sortBy}-${order}`}
                        onChange={(event) => {
                            const [newSortBy, newOrder] =
                                event.target.value.split("-")

                            setSortBy(newSortBy)
                            setOrder(newOrder as "asc" | "desc")
                        }}
                    >
                        <option value="title-asc">
                            Orden: Título (A-Z)
                        </option>

                        <option value="title-desc">
                            Orden: Título (Z-A)
                        </option>

                        <option value="playTime-asc">
                            Orden: Duración (menor a mayor)
                        </option>

                        <option value="playTime-desc">
                            Orden: Duración (mayor a menor)
                        </option>

                        <option value="minPlayers-asc">
                            Orden: Jugadores (menor a mayor)
                        </option>

                        <option value="minPlayers-desc">
                            Orden: Jugadores (mayor a menor)
                        </option>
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
                                <img
                                    src={getGameImage(game)}
                                    alt={`Portada de ${game.title}`}
                                    onError={(event) => {
                                        event.currentTarget.src =
                                            getCategoryImage(game.category)
                                    }}
                                />


                                <button
                                    type="button"
                                    className={`favorite-button ${game.favorite ? "active" : ""
                                        }`}
                                    onClick={() =>
                                        handleToggleFavorite(game)
                                    }
                                    title={
                                        game.favorite
                                            ? "Quitar de favoritos"
                                            : "Agregar a favoritos"
                                    }
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2-4.6-4.4 6.3-.9L12 2.8z" />
                                    </svg>
                                </button>


                                <span
                                    className={`game-status ${game.status === "wishlist"
                                        ? "game-status-wishlist"
                                        : "game-status-owned"
                                        }`}
                                >
                                    {game.status === "owned"
                                        ? "En colección"
                                        : "Wishlist"}
                                </span>
                            </div>


                            <div className="game-card-content">
                                <div className="game-card-title">
                                    <h2>{game.title}</h2>
                                </div>


                                <div className="game-description-wrapper">
                                    <p
                                        className={`game-description ${expandedGameId === game._id
                                            ? "expanded"
                                            : ""
                                            }`}
                                    >
                                        {game.description}
                                    </p>


                                    <div className="description-toggle-space">
                                        {game.description &&
                                            game.description.length > 100 && (
                                                <button
                                                    type="button"
                                                    className="description-toggle"
                                                    onClick={() =>
                                                        setExpandedGameId(
                                                            expandedGameId ===
                                                                game._id
                                                                ? null
                                                                : game._id
                                                        )
                                                    }
                                                >
                                                    {expandedGameId ===
                                                        game._id
                                                        ? "Ver menos"
                                                        : "Ver más"}
                                                </button>
                                            )}
                                    </div>
                                </div>


                                <div className="game-details">
                                    <div className="game-detail">
                                        <span className="game-detail-icon">👤</span>
                                        <span>
                                            Jugadores: {game.minPlayers}-{game.maxPlayers}
                                        </span>
                                    </div>

                                    {game.playTime && (
                                        <div className="game-detail">
                                            <span className="game-detail-icon">🕑</span>
                                            <span>
                                                Duración: {game.playTime} min
                                            </span>
                                        </div>
                                    )}

                                    {game.category && (
                                        <div className="game-detail">
                                            <span className="game-detail-icon">🏷️</span>
                                            <span>
                                                Categoría: {game.category}
                                            </span>
                                        </div>
                                    )}
                                </div>


                                <div className="game-card-footer">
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
        </>
    )
}

export { GamesPage }