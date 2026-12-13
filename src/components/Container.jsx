import { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setUser, logout } from '../features/auth.slice'
import { useAxiosInterceptor } from '../hooks/useAxiosInterceptor'
import Navbar from './Navbar'
import ErrorAlert from './ErrorAlert'
import CompleteProfile from './CompleteProfile'

// Layout privado: navbar + la page de la ruta. Antes de mostrarla se asegura de tener al usuario cargado
const Container = () => {

    const [loadError, setLoadError] = useState('')

    const user = useSelector((state) => state.auth.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useAxiosInterceptor()

    // Al recargar la pagina el usuario no esta en memoria (solo el token): se pide de nuevo.
    // Tambien deja el usuario con los datos actuales del back (plan, entrenador)
    useEffect(() => {
        api.get('/users/me')
            .then((response) => {
                dispatch(setUser(response.data.user))
            })
            .catch((error) => {
                // el 401 ya lo maneja el interceptor
                setLoadError(getErrorMessage(error))
            })
    }, [dispatch])

    const handleLogout = () => {
        localStorage.removeItem('token')
        dispatch(logout())
        navigate('/login')
    }

    if (!user) {
        return (
            <main className="page">
                <ErrorAlert message={loadError} />
                {loadError
                    ? <button className="btn btn-outline" type="button" onClick={handleLogout}>Volver al login</button>
                    : <p className="muted">Cargando tu sesión...</p>}
            </main>
        )
    }

    // cuenta creada con Google: falta la edad, no se muestra la app hasta completarla
    if (user.role === 'client' && (user.age === undefined || user.age === null)) {
        return <CompleteProfile onLogout={handleLogout} />
    }

    return (
        <>
            <Navbar />
            <Outlet />
        </>
    )
}

export default Container
