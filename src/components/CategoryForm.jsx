import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { categorySchema } from '../validators/categories.validators'
import { addCategory } from '../features/categories.slice'
import ErrorAlert from './ErrorAlert'
import FormField from './FormField'

// POST /categories con { name }. El back responde 409 si ya existe
const CategoryForm = () => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(categorySchema),
        mode: 'onChange',
        defaultValues: { name: '' }
    })

    const processForm = (data) => {
        setLoading(true)
        setServerError('')

        api.post('/categories', data)
            .then((response) => {
                dispatch(addCategory(response.data.category))
                toast.success('Categoría creada')
                reset()
            })
            .catch((error) => {
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <section className="panel" aria-labelledby="new-cat">
            <h2 id="new-cat">Nueva categoría</h2>
            <p className="muted">Nombre de 3 a 30 caracteres.</p>
            <ErrorAlert message={serverError} />
            <form noValidate onSubmit={handleSubmit(processForm)}>
                <FormField
                    id="cat-name"
                    label="Nombre"
                    registration={register('name')}
                    error={errors.name?.message}
                />
                <button className="btn btn-block" type="submit" disabled={!isValid || loading}>
                    {loading ? 'Creando...' : 'Crear categoría'}
                </button>
            </form>
        </section>
    )
}

export default CategoryForm
