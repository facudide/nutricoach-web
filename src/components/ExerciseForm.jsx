import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { exerciseSchema } from '../validators/exercises.validators'
import { muscleGroups } from '../config/muscleGroups'
import ErrorAlert from './ErrorAlert'
import FormField from './FormField'
import SelectField from './SelectField'

// POST /exercises como multipart/form-data (name, muscleGroup e image). Solo admin
// onCreated lo pasa la page: vuelve a pedir la lista
const ExerciseForm = ({ onCreated }) => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(exerciseSchema),
        mode: 'onChange',
        defaultValues: { name: '', muscleGroup: '' }
    })

    const processForm = (data) => {
        setLoading(true)
        setServerError('')

        // El tamano de la imagen ya se valido en el schema (G11). No se manda imageUrl: lo genera el back
        const formData = new FormData()
        formData.append('name', data.name)
        formData.append('muscleGroup', data.muscleGroup)
        if (data.image && data.image.length > 0) {
            formData.append('image', data.image[0]) // el back espera el campo "image"
        }

        // Sin Content-Type: axios arma el boundary solo. Subida de imagenes: 15 cada 10 min (G10), el 429 se muestra con getErrorMessage
        api.post('/exercises', formData)
            .then(() => {
                toast.success('Ejercicio creado')
                reset() // tambien vacia el input file porque esta dentro del <form>
                onCreated()
            })
            .catch((error) => {
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <section className="panel" aria-labelledby="new-ex">
            <h2 id="new-ex">Nuevo ejercicio</h2>
            <p className="muted">Nombre de 3 a 50 caracteres.</p>
            <ErrorAlert message={serverError} />
            <form noValidate onSubmit={handleSubmit(processForm)}>
                <FormField
                    id="n-name"
                    label="Nombre"
                    registration={register('name')}
                    error={errors.name?.message}
                />
                <SelectField
                    id="n-group"
                    label="Grupo muscular"
                    options={muscleGroups}
                    placeholder="Elegí un grupo"
                    registration={register('muscleGroup')}
                    error={errors.muscleGroup?.message}
                />
                <div className="field">
                    <label htmlFor="n-image">Imagen</label>
                    <input
                        className={`input${errors.image ? ' is-invalid' : ''}`}
                        id="n-image"
                        type="file"
                        accept="image/*"
                        aria-invalid={errors.image ? 'true' : undefined}
                        {...register('image')}
                    />
                    <span className="hint">Opcional. Hasta 2 MB.</span>
                    {errors.image && <span className="field-error">{errors.image.message}</span>}
                </div>
                <button className="btn btn-block" type="submit" disabled={!isValid || loading}>
                    {loading ? 'Creando...' : 'Crear ejercicio'}
                </button>
            </form>
        </section>
    )
}

export default ExerciseForm
