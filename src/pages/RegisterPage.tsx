import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import type { SubmitEvent } from "react"
import { registerUser } from "../services/auth.service.ts"

const RegisterPage = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError("")

        try {
            await registerUser({
                name,
                email,
                password
            })

            navigate("/")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-header">
                <h1>Boardgames</h1>

                <div className="auth-divider">
                    <span></span>
                    <span className="auth-dice">🎲</span>
                    <span></span>
                </div>
            </section>

            <section className="auth-card">
                <h2>Crear cuenta</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Nombre</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Ingresá tu nombre"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Ingresá tu email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Ingresá tu contraseña"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="form-error">
                            {error}
                        </p>
                    )}

                    <button className="primary-button" type="submit">
                        Crear cuenta
                    </button>
                </form>

                <p className="auth-link">
                    ¿Ya tenés cuenta?{" "}
                    <Link to="/">
                        Iniciar sesión
                    </Link>
                </p>
            </section>
        </main>
    )
}

export { RegisterPage }