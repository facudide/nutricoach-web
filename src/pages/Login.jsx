import { Link } from 'react-router'
import LoginForm from '../components/LoginForm'
import GoogleLoginButton from '../components/GoogleLoginButton'

const Login = () => {
    return (
        <main className="auth">
            <aside className="auth-side">
                <Link className="brand" to="/">
                    <img className="brand-logo" src="/logo.svg" alt="Logo de NutriCoach" />
                    NutriCoach
                </Link>
                <div className="hero-plate" aria-hidden="true" />
                <p>
                    Armá tus recetas y mirá cuánta proteína, carbohidratos y grasa tiene
                    cada una.
                </p>
            </aside>

            <section className="auth-main">
                <div className="auth-card">
                    <h1>Ingresá a tu cuenta</h1>
                    <p className="lede">
                        Usá el usuario y la contraseña con los que te registraste.
                    </p>

                    <LoginForm />

                    <GoogleLoginButton />

                    <p className="auth-switch">
                        ¿Todavía no tenés cuenta? <Link to="/register">Registrate</Link>
                    </p>
                </div>
            </section>
        </main>
    )
}

export default Login