import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { loginSchema } from '../validators/auth.validators'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { login } from '../features/auth.slice'
import ErrorAlert from './ErrorAlert'
import FormField from './FormField'

const LoginForm = () => {

    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(loginSchema),
        mode: 'onChange'
    })

    const processForm = (data) => {
        setLoading(true);
        setServerError('');

        api.post('/auth/login', data)
            .then((response) => {
                // response.data = { message, token, id, role, user }
                localStorage.setItem('token', response.data.token);
                dispatch(login(response.data));
                // "/" manda a cada rol a su pagina de inicio
                navigate('/');
            })
            .catch((error) => {
                setServerError(getErrorMessage(error));
            })
            .finally(() => {
                setLoading(false);
            })
    }

    return (
        <>
            <ErrorAlert message={serverError} />

            <form noValidate onSubmit={handleSubmit(processForm)}>
                <FormField
                    label="Usuario"
                    id="username"
                    autoComplete="username"
                    registration={register('username')}
                    error={errors.username?.message}
                />

                <FormField
                    label="Contraseña"
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    registration={register('password')}
                    error={errors.password?.message}
                />

                <button
                    className="btn btn-block"
                    type="submit"
                    disabled={!isValid || loading}
                >
                    {loading ? 'Ingresando...' : 'Ingresar'}
                </button>
            </form>
        </>
    )
}

export default LoginForm