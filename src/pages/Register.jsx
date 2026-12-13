import { Link } from 'react-router'
import RegisterForm from '../components/RegisterForm'
import GoogleLoginButton from '../components/GoogleLoginButton'

const Register = () => {
    return (
        <main className="auth">
            <aside className="auth-side">
                <Link className="brand" to="/"><img className="brand-logo" src="/logo.svg" alt="Logo de NutriCoach" />NutriCoach</Link>
                <div className="hero-plate" aria-hidden="true"></div>
                <p>Empezás con el plan plus: hasta 4 recetas manuales. Más adelante podés pasarte a premium.</p>
            </aside>

            <section className="auth-main">
                <div className="auth-card">
                    <h1>Creá tu cuenta</h1>
                    <p className="lede">Completá tus datos. Al terminar entrás directo a la app.</p>

                    <RegisterForm />

                    <GoogleLoginButton />

                    <p className="auth-switch">¿Ya tenés cuenta? <Link to="/">Ingresá</Link></p>
                </div>
            </section>
        </main>
    )
}

export default Register