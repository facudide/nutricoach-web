import { useState } from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { login } from '../features/auth.slice'
import ErrorAlert from './ErrorAlert'

// Botón "Continuar con Google". Google devuelve un ID token (credential) que se manda al back,
// el back lo verifica y responde con el mismo formato que /auth/login.
const GoogleLoginButton = () => {

    const [serverError, setServerError] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // si no hay Client ID configurado (.env) no mostramos el botón
    if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) {
        return null;
    }

    const handleSuccess = (credentialResponse) => {
        setServerError('');

        api.post('/auth/google', { credential: credentialResponse.credential })
            .then((response) => {
                // response.data = { message, token, id, role, user }
                localStorage.setItem('token', response.data.token);
                dispatch(login(response.data));
                navigate('/');
            })
            .catch((error) => {
                setServerError(getErrorMessage(error));
            })
    }

    return (
        <>
            <div className="auth-divider">o</div>
            <ErrorAlert message={serverError} />
            <div className="google-btn">
                <GoogleLogin
                    onSuccess={handleSuccess}
                    onError={() => setServerError('No se pudo iniciar sesión con Google.')}
                    text="continue_with"
                    locale="es"
                />
            </div>
        </>
    )
}

export default GoogleLoginButton
