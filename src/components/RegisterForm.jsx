import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { registerSchema } from '../validators/auth.validators'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { login } from '../features/auth.slice'
import FormField from './FormField'
import ErrorAlert from './ErrorAlert'


const RegisterForm = () => {

    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(registerSchema),
        mode: 'onChange'
    })


    const processForm = (data) => {
        // data ya viene sin repeatPassword: el schema lo descarta con strip() (el back rechaza keys extra, G9)
        setLoading(true);
        setServerError('');

        api.post('/auth/register', data)
            .then((response) => {
                // misma respuesta que el login: queda con la sesion iniciada
                localStorage.setItem('token', response.data.token);
                dispatch(login(response.data));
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

            <form onSubmit={handleSubmit(processForm)} noValidate>
                <div className="form-row">
                    <FormField id="name" label="Nombre" autoComplete="given-name"
                        registration={register('name')} error={errors.name?.message} /> 
                    <FormField id="surname" label="Apellido" autoComplete="family-name"
                        registration={register('surname')} error={errors.surname?.message} />
                </div>

                <div className="form-row">
                    <FormField id="username" label="Usuario" autoComplete="username"
                        registration={register('username')} error={errors.username?.message} />
                    <FormField id="age" label="Edad" type="number"
                        registration={register('age')} error={errors.age?.message} />
                </div>

                <FormField id="email" label="Correo electrónico" type="email" autoComplete="email"
                    registration={register('email')} error={errors.email?.message} />

                <div className="form-row">
                    <FormField id="password" label="Contraseña" type="password" autoComplete="new-password"
                        hint="De 6 a 30 caracteres, con al menos una letra y un número."
                        registration={register('password')} error={errors.password?.message} />
                    <FormField id="repeatPassword" label="Repetir contraseña" type="password" autoComplete="new-password"
                        registration={register('repeatPassword')} error={errors.repeatPassword?.message} />
                </div>

                <button className="btn btn-block" type="submit" disabled={!isValid || loading}>
                    {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                </button>
            </form>
        </>
    )
}

export default RegisterForm
