import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { exerciseSchema } from '../validators/exercises.validators'
import { updateExercise, removeExercise } from '../features/exercises.slice'
import FormField from './FormField'
import SelectField from './SelectField'
import { muscleGroups, getMuscleGroupLabel } from '../config/muscleGroups'

// Un ejercicio. Solo el admin ve Editar / Eliminar; el resto lo ve en modo lectura
// onDeleted lo pasa la page: si era el unico de la ultima pagina, vuelve a la anterior
const ExerciseCard = ({ exercise, isAdmin, onDeleted }) => {

    const [isEditing, setIsEditing] = useState(false)
    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
    const [loading, setLoading] = useState(false)
    const [loadingEdit, setLoadingEdit] = useState(false)
    const [cardError, setCardError] = useState('')

    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(exerciseSchema),
        mode: 'onChange',
        defaultValues: { name: exercise.name, muscleGroup: exercise.muscleGroup }
    })

    // GET /exercises/:id al abrir la edicion: el formulario se carga con lo que dice el servidor y no con la lista,
    // que puede estar desactualizada. Respuesta { data: exercise }. Si falla (400/404) no se entra a editar
    const startEditing = () => {
        setLoadingEdit(true)
        setCardError('')

        api.get(`/exercises/${exercise._id}`)
            .then((response) => {
                const fresh = response.data.data
                dispatch(updateExercise(fresh)) // deja la lista y la miniatura con el dato del servidor
                reset({ name: fresh.name, muscleGroup: fresh.muscleGroup })
                setIsEditing(true)
            })
            .catch((error) => {
                setCardError(getErrorMessage(error))
            })
            .finally(() => {
                setLoadingEdit(false)
            })
    }

    // El reset con valores explicitos tambien descarta el archivo elegido: aca no hay <form>
    // y si no se limpia, el FileList viejo se mandaria en la proxima edicion
    const cancelEditing = () => {
        reset({ name: exercise.name, muscleGroup: exercise.muscleGroup })
        setCardError('')
        setIsEditing(false)
    }

    // PATCH /exercises/:id como multipart (name, muscleGroup e image opcional). No se manda imageUrl: lo genera el back
    const processUpdate = (data) => {
        setLoading(true)
        setCardError('')

        const formData = new FormData()
        formData.append('name', data.name)
        formData.append('muscleGroup', data.muscleGroup)
        if (data.image && data.image.length > 0) {
            formData.append('image', data.image[0]) // el back espera el campo "image"
        }

        // Respuesta { message, data: exercise }. Sin Content-Type: axios arma el boundary solo
        api.patch(`/exercises/${exercise._id}`, formData)
            .then((response) => {
                const updated = response.data.data
                dispatch(updateExercise(updated))
                reset({ name: updated.name, muscleGroup: updated.muscleGroup })
                toast.success('Ejercicio actualizado')
                setIsEditing(false)
            })
            .catch((error) => {
                setCardError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    // DELETE /exercises/:id. El back responde 409 si el ejercicio esta en una rutina
    const processDelete = () => {
        setLoading(true)
        setCardError('')

        api.delete(`/exercises/${exercise._id}`)
            .then(() => {
                dispatch(removeExercise(exercise._id))
                toast.success('Ejercicio eliminado')
                onDeleted()
            })
            .catch((error) => {
                setCardError(getErrorMessage(error))
                setIsConfirmingDelete(false)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const thumb = (
        <div className="thumb" role="img" aria-label="Imagen del ejercicio">
            {exercise.imageUrl ? <img src={exercise.imageUrl} alt="" /> : 'Sin imagen'}
        </div>
    )

    if (isEditing) {
        return (
            <li className="ex-card">
                {thumb}
                <FormField
                    id={`e-name-${exercise._id}`}
                    label="Nombre"
                    registration={register('name')}
                    error={errors.name?.message}
                />
                <SelectField
                    id={`e-group-${exercise._id}`}
                    label="Grupo muscular"
                    options={muscleGroups}
                    registration={register('muscleGroup')}
                    error={errors.muscleGroup?.message}
                />
                <div className="field">
                    <label htmlFor={`e-image-${exercise._id}`}>Cambiar imagen</label>
                    <input
                        className={`input${errors.image ? ' is-invalid' : ''}`}
                        id={`e-image-${exercise._id}`}
                        type="file"
                        accept="image/*"
                        aria-invalid={errors.image ? 'true' : undefined}
                        {...register('image')}
                    />
                    <span className="hint">Hasta 2 MB.</span>
                    {errors.image && <span className="field-error">{errors.image.message}</span>}
                </div>
                {cardError && <span className="field-error" role="alert">{cardError}</span>}
                <div className="recipe-actions">
                    <button className="btn btn-sm" type="button" disabled={!isValid || loading} onClick={handleSubmit(processUpdate)}>
                        {loading ? 'Guardando...' : 'Guardar'}
                    </button>
                    <button className="btn btn-outline btn-sm" type="button" onClick={cancelEditing}>Cancelar</button>
                </div>
            </li>
        )
    }

    let actions
    if (isConfirmingDelete) {
        actions = (
            <>
                <span className="confirm-text">¿Eliminar este ejercicio?</span>
                <button className="btn btn-danger btn-sm" type="button" disabled={loading} onClick={processDelete}>Sí, eliminar</button>
                <button className="btn btn-outline btn-sm" type="button" onClick={() => setIsConfirmingDelete(false)}>Cancelar</button>
            </>
        )
    } else {
        actions = (
            <>
                <button className="btn btn-outline btn-sm" type="button" disabled={loadingEdit} onClick={startEditing}>
                    {loadingEdit ? 'Cargando...' : 'Editar'}
                </button>
                <button className="btn btn-danger btn-sm" type="button" disabled={loadingEdit} onClick={() => setIsConfirmingDelete(true)}>Eliminar</button>
            </>
        )
    }

    return (
        <li className="ex-card">
            {thumb}
            <h3>{exercise.name}</h3>
            <span className="chip">{getMuscleGroupLabel(exercise.muscleGroup)}</span>
            {cardError && <span className="field-error" role="alert">{cardError}</span>}
            {isAdmin && (
                <div className="recipe-actions">
                    {actions}
                </div>
            )}
        </li>
    )
}

export default ExerciseCard
