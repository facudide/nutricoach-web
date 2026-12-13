import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'

// HOC: recibe un componente y devuelve otro que primero chequea sesión y rol.
// El componente interno tiene nombre (RoleGuard) para que el linter de hooks acepte el useSelector.
export const ProtectedRouteHOC = (Component, rolesPermitidos = []) => {
    const RoleGuard = (props) => {
        const { isAuthenticated, user } = useSelector((state) => state.auth)

        if (!isAuthenticated) return <Navigate to="/login" replace />

        // "/" hace que HomeRedirect mande a cada rol a su inicio (no hay page /unauthorized)
        if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(user?.role)) {
            return <Navigate to="/" replace />
        }

        return <Component {...props} />
    }
    return RoleGuard
}
