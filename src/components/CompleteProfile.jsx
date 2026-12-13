import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useDispatch } from 'react-redux'
import { completeProfileSchema } from '../validators/auth.validators'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setUser } from '../features/auth.slice'
import ErrorAlert from './ErrorAlert'
import FormField from './FormField'

// Se muestra a los clientes que entraron con Google y todavía no cargaron la edad
const CompleteProfile = ({ onLogout }) => {

    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(completeProfileSchema),
        mode: 'onChange'
    })

    const processForm = (data) => {
        setLoading(true);
        setServerError('');

        api.patch('/users/completeProfile', data)
            .then((response) => {
                // con la edad cargada, Container deja de mostrar esta pantalla
                dispatch(setUser(response.data.user));
            })
            .catch((error) => {
                setServerError(getErrorMessage(error));
            })
            .finally(() => {
                setLoading(false);
            })
    }

    return (
        <main className="auth">
            <section className="auth-main">
                <div className="auth-card">
                    <h1>Completá tu perfil</h1>
                    <p className="lede">Google no nos da tu edad, necesitamos que la ingreses para terminar de crear tu cuenta.</p>

                    <ErrorAlert message={serverError} />

                    <form noValidate onSubmit={handleSubmit(processForm)}>
                        <FormField id="age" label="Edad" type="number"
                            registration={register('age')} error={errors.age?.message} />

                        <button className="btn btn-block" type="submit" disabled={!isValid || loading}>
                            {loading ? 'Guardando...' : 'Continuar'}
                        </button>
                    </form>

                    <p className="auth-switch">
                        <button className="btn btn-outline" type="button" onClick={onLogout}>Cerrar sesión</button>
                    </p>
                </div>
            </section>
        </main>
    )
}

export default CompleteProfile
