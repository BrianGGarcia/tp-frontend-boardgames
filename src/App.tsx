import { Navigate, Route, Routes } from "react-router-dom"
import { LoginPage } from "./pages/LoginPage.tsx"
import { RegisterPage } from "./pages/RegisterPage.tsx"
import { GamesPage } from "./pages/GamesPage.tsx"
import { GameFormPage } from "./pages/GameFormPage.tsx"
import { ProtectedRoute } from "./components/ProtectedRoute.tsx"
import { PublicRoute } from "./components/PublicRoute.tsx"
import "./styles/App.css"

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/new" element={<GameFormPage />} />
        <Route path="/games/:id/edit" element={<GameFormPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

  )
}

export { App }