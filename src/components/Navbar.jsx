import { Link, NavLink, useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/auth.slice'

// El primer link de cada rol es su pagina de inicio (el logo lleva ahi)
const linksByRole = {
    client: [
        { to: '/dashboard', label: 'Inicio' },
        { to: '/recipes', label: 'Mis recetas' },
        { to: '/recipes/new', label: 'Nueva receta' },
        { to: '/my-routines', label: 'Mis rutinas' },
        { to: '/trainers', label: 'Entrenadores' },
    ],
    trainer: [
        { to: '/trainer', label: 'Inicio' },
        { to: '/myClients', label: 'Mis clientes' },
        { to: '/routines', label: 'Rutinas' },
        { to: '/exercises', label: 'Ejercicios' },
        { to: '/profile', label: 'Mi perfil' },
    ],
    admin: [
        { to: '/admin', label: 'Inicio' },
        { to: '/categories', label: 'Categorías' },
        { to: '/exercises', label: 'Ejercicios' },
        { to: '/adminUsers', label: 'Usuarios' },
    ],
}

const roleLabels = {
    trainer: 'entrenador',
    admin: 'admin',
}

const Navbar = () => {

    const user = useSelector((state) => state.auth.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const links = linksByRole[user.role]
    const isPremium = user.role === 'client' && user.plan === 'premium'
    const badgeText = user.role === 'client' ? user.plan : roleLabels[user.role]

    const handleLogout = () => {
        localStorage.removeItem('token')
        dispatch(logout())
        navigate('/login')
    }

    return (
        <header className="topbar">
            <div className="topbar-inner">
                <Link className="brand" to={links[0].to}>
                    <img className="brand-logo" src="/logo-icon.png" alt="Logo de NutriCoach" />
                    NutriCoach
                </Link>

                <nav aria-label="Principal">
                    {links.map((link) => (
                        <NavLink key={link.to} className="nav-link" to={link.to} end>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="user-chip">
                    <span>{user.name} {user.surname}</span>
                    <span className={isPremium ? 'badge badge-premium' : 'badge'}>{badgeText}</span>
                    <button className="btn btn-outline btn-sm" type="button" onClick={handleLogout}>
                        Salir
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Navbar
