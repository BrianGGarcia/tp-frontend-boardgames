import { useState } from "react"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { registerUser } from "../services/auth.service.ts"

const RegisterPage = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
            <header className="auth-header">
                <h1>Boardgames</h1>

                <div className="auth-divider">
                    <span></span>
                    <span className="auth-dice">🎲</span>
                    <span></span>
                </div>
            </header>

            <section className="auth-card">
                <h2>Crear cuenta</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name" className="input-label">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 20c0-4 3.5-7 8-7s8 3 8 7" />
                            </svg>

                            Nombre
                        </label>

                        <input
                            id="name"
                            type="text"
                            placeholder="Ingresá tu nombre"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email" className="input-label">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="M3 7l9 6 9-6" />
                            </svg>

                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Ingresá tu email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="input-label">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <rect x="5" y="10" width="14" height="10" rx="2" />
                                <path d="M8 10V7a4 4 0 018 0v3" />
                            </svg>

                            Contraseña
                        </label>

                        <div className="password-input">
                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Ingresá tu contraseña"
                                value={password}
                                onChange={(event) =>
                                    setPassword(
                                        event.target.value
                                    )
                                }
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword
                                        ? "Ocultar contraseña"
                                        : "Mostrar contraseña"
                                }
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                                    <circle cx="12" cy="12" r="3" />

                                    {!showPassword && (
                                        <path d="M4 4L20 20" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p className="form-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="primary-button"
                    >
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