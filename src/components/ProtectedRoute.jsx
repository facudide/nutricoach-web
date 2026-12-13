import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

// Ruta sin UI propia: si no hay sesión redirige, si hay renderiza las rutas hijas
const ProtectedRoute = () => {
    const isAuth = useSelector((state) => state.auth.isAuthenticated)

    if (!isAuth) return <Navigate to="/login" replace />

    return <Outlet />
}

export default ProtectedRoute
