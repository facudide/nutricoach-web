import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { createUserSchema } from '../validators/users.validators'
import FormField from './FormField'
import SelectField from './SelectField'
import ErrorAlert from './ErrorAlert'

const roleOptions = [
    { value: 'client', label: 'Cliente' },
    { value: 'trainer', label: 'Entrenador' },
    { value: 'admin', label: 'Administrador' },
]

const planOptions = [
    { value: 'plus', label: 'Plus' },
    { value: 'premium', label: 'Premium' },
]

// POST /users/createUser. El rol elegido decide si se pide precio (trainer) o plan (client)
const AdminUserForm = () => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(createUserSchema),
        mode: 'onChange',
        defaultValues: {
            name: '',
            surname: '',
            username: '',
            age: '',
            email: '',
            password: '',
            repeatPassword: '',
            role: 'client',
            plan: 'plus',
            price: '',
        }
    })

    // watch vuelve a renderizar cuando cambia el rol, así se muestran los campos que corresponden
    const role = watch('role')

    const processForm = (data) => {
        setLoading(true)
        setServerError('')

        // G9: data ya viene sin repeatPassword y sin los campos que no son del rol (los saca el schema)
        api.post('/users/createUser', data)
            .then(() => {
                // el 201 devuelve solo { message }, no el usuario: no hay nada que guardar en el store
                toast.success('Usuario creado')
                reset()
            })
            .catch((error) => {
                // 409 si ya existe el username o el email
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <section className="panel" aria-labelledby="u-title">
            <h2 id="u-title">Datos del usuario</h2>
            <p className="muted">Los mismos campos del registro, más el rol.</p>
            <ErrorAlert message={serverError} />
            <form noValidate onSubmit={handleSubmit(processForm)}>
                <div className="form-row">
                    <FormField id="u-name" label="Nombre" autoComplete="given-name" hint="3 a 25 caracteres."
                        registration={register('name')} error={errors.name?.message} />
                    <FormField id="u-surname" label="Apellido" autoComplete="family-name" hint="3 a 25 caracteres."
                        registration={register('surname')} error={errors.surname?.message} />
                </div>

                <div className="form-row">
                    <FormField id="u-username" label="Usuario" autoComplete="username" hint="3 a 20 caracteres."
                        registration={register('username')} error={errors.username?.message} />
                    <FormField id="u-age" label="Edad" type="number"
                        registration={register('age')} error={errors.age?.message} />
                </div>

                <FormField id="u-email" label="Correo electrónico" type="email" autoComplete="email"
                    registration={register('email')} error={errors.email?.message} />

                <div className="form-row">
                    <FormField id="u-pass" label="Contraseña" type="password" autoComplete="new-password"
                        hint="De 6 a 30 caracteres, con al menos una letra y un número."
                        registration={register('password')} error={errors.password?.message} />
                    <FormField id="u-pass2" label="Repetir contraseña" type="password" autoComplete="new-password"
                        registration={register('repeatPassword')} error={errors.repeatPassword?.message} />
                </div>

                <div className="form-row">
                    <SelectField
                        id="u-role"
                        label="Rol"
                        options={roleOptions}
                        registration={register('role')}
                        error={errors.role?.message}
                    />
                    {role === 'trainer' && (
                        <FormField id="u-price" label="Precio" type="number" hint="Lo ven los clientes al elegir entrenador."
                            registration={register('price')} error={errors.price?.message} />
                    )}
                    {role === 'client' && (
                        <SelectField id="u-plan" label="Plan" options={planOptions}
                            registration={register('plan')} error={errors.plan?.message} />
                    )}
                </div>

                <button className="btn" type="submit" disabled={!isValid || loading}>
                    {loading ? 'Creando...' : 'Crear usuario'}
                </button>
            </form>
        </section>
    )
}

export default AdminUserForm
