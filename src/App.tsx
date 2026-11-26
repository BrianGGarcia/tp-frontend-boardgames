import { Route, Routes } from "react-router-dom"
import { LoginPage } from "./pages/LoginPage"
import { RegisterPage } from "./pages/RegisterPage"
import { GamesPage } from "./pages/GamesPage"
import { GameFormPage } from "./pages/GameFormPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/games" element={<GamesPage />} />
      <Route path="/games/new" element={<GameFormPage />} />
    </Routes>
  )
}

export { App }