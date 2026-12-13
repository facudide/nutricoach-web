import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setUser } from '../features/auth.slice'
import { changePricingSchema } from '../validators/users.validators'
import FormField from './FormField'
import ErrorAlert from './ErrorAlert'

// PATCH /users/changePricing con { newPrice }
const PricingForm = ({ currentPrice }) => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(changePricingSchema),
        mode: 'onChange',
    })

    // G4: no se usa la respuesta del PATCH; se vuelve a pedir GET /users/me para actualizar el store
    const processForm = (data) => {
        setLoading(true)
        setServerError('')

        api.patch('/users/changePricing', data)
            .then(() => api.get('/users/me'))
            .then((response) => {
                dispatch(setUser(response.data.user))
                toast.success('Precio actualizado')
            })
            .catch((error) => {
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <section className="panel" aria-labelledby="pr-title">
            <h2 id="pr-title">Tu precio</h2>
            <p className="muted">Se muestra en la lista de entrenadores.</p>
            <form noValidate onSubmit={handleSubmit(processForm)}>
                {/* el campo arranca con el precio actual del entrenador */}
                <FormField id="p-price" label="Precio" type="number" defaultValue={currentPrice}
                    registration={register('newPrice')} error={errors.newPrice?.message} />
                <ErrorAlert message={serverError} />
                <button className="btn" type="submit" disabled={!isValid || loading}>
                    {loading ? 'Guardando...' : 'Guardar precio'}
                </button>
            </form>
        </section>
    )
}

export default PricingForm
