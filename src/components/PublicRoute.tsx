import { Navigate, Outlet } from "react-router-dom"

const PublicRoute = () => {
    const token = localStorage.getItem("token")

    if (token) {
        return <Navigate to="/games" replace />
    }

    return <Outlet />
}

export { PublicRoute }