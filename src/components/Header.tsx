import { Link, useLocation } from "react-router-dom"

const Header = () => {
    const location = useLocation()

    const params = new URLSearchParams(location.search)

    const status = params.get("status")
    const favorite = params.get("favorite")

    const isGames = !status && !favorite
    const isWishlist = status === "wishlist"
    const isFavorites = favorite === "true"

    const handleLogout = () => {
        localStorage.removeItem("token")
        window.location.href = "/"
    }

    return (
        <header className="main-header">
            <div className="main-header-content">
                <Link to="/games" className="header-logo">
                    🎲 Boardgames
                </Link>

                <nav className="header-nav">
                    <Link
                        to="/games"
                        className={isGames ? "active" : ""}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 3L3 8l9 5 9-5-9-5z" />
                            <path d="M3 12l9 5 9-5" />
                            <path d="M3 16l9 5 9-5" />
                        </svg>

                        Mis juegos
                    </Link>

                    <Link
                        to="/games?favorite=true"
                        className={isFavorites ? "active" : ""}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2-4.6-4.4 6.3-.9L12 2.8z" />
                        </svg>

                        Favoritos
                    </Link>

                    <Link
                        to="/games?status=wishlist"
                        className={isWishlist ? "active" : ""}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 000-7.8z" />
                        </svg>

                        Wishlist
                    </Link>
                </nav>

                <button
                    type="button"
                    className="header-logout"
                    onClick={handleLogout}
                >
                    Cerrar sesión
                </button>
            </div>
        </header>
    )
}

export { Header }