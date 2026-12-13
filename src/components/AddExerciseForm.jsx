import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { routineExerciseSchema } from '../validators/routines.validators'
import FormField from './FormField'
import SelectField from './SelectField'
import ErrorAlert from './ErrorAlert'

// Solo para el entrenador. Agrega de a uno con POST /routines/:id/exercise ({ exercise, sets, reps })
// o junta varios en un borrador local y los manda juntos con POST /routines/:id/addSet
// exerciseOptions: [{ value, label }] que arma la page. onAdded avisa a la page para que vuelva a pedir la rutina
const AddExerciseForm = ({ routineId, exerciseOptions, onAdded }) => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')
    // Borrador: [{ exercise, name, sets, reps }]. Es local porque no se manda hasta "Guardar lista"
    const [draft, setDraft] = useState([])
    const [draftError, setDraftError] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(routineExerciseSchema),
        mode: 'onChange',
        defaultValues: {
            exercise: '',
            sets: '',
            reps: '',
        }
    })

    const processForm = (data) => {
        setLoading(true)
        setServerError('')
        setDraftError('')

        api.post(`/routines/${routineId}/exercise`, data)
            .then(() => {
                // La rutina de la respuesta no viene populada: la page vuelve a pedir el detalle
                toast.success('Ejercicio agregado')
                reset()
                onAdded()
            })
            .catch((error) => {
                // 409 si el ejercicio ya está en la rutina
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    // No llama al back: handleSubmit valida con el mismo schema y solo después llega acá
    const addToDraft = (data) => {
        setServerError('')

        if (draft.some((item) => item.exercise === data.exercise)) {
            setDraftError('Ese ejercicio ya está en la lista.')
            return
        }

        setDraftError('')
        // El nombre se guarda solo para mostrarlo; no se manda al back
        const option = exerciseOptions.find((exerciseOption) => exerciseOption.value === data.exercise)
        setDraft([...draft, { ...data, name: option.label }])
        reset()
    }

    const removeFromDraft = (exerciseId) => {
        setDraft(draft.filter((item) => item.exercise !== exerciseId))
        setDraftError('')
    }

    const saveDraft = () => {
        setLoading(true)
        setServerError('')
        setDraftError('')

        // G6: addSet recibe un ARRAY. G9: el back rechaza keys desconocidas, por eso se saca "name"
        const body = draft.map((item) => ({ exercise: item.exercise, sets: item.sets, reps: item.reps }))

        api.post(`/routines/${routineId}/addSet`, body)
            .then(() => {
                toast.success('Ejercicios agregados')
                setDraft([])
                reset()
                onAdded()
            })
            .catch((error) => {
                // 409 si algún ejercicio ya está en la rutina. La lista queda para poder corregirla
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <section className="panel" aria-labelledby="add-title">
            <h2 id="add-title">Agregar ejercicio</h2>
            <p className="muted">Elegilo de la lista de ejercicios.</p>
            <ErrorAlert message={draftError || serverError} />
            <form noValidate onSubmit={handleSubmit(processForm)}>
                <SelectField id="add-exercise" label="Ejercicio" options={exerciseOptions} placeholder="Elegí un ejercicio"
                    registration={register('exercise')} error={errors.exercise?.message} />
                <div className="form-row">
                    <FormField id="add-sets" label="Series" type="number"
                        registration={register('sets')} error={errors.sets?.message} />
                    <FormField id="add-reps" label="Repeticiones" type="number"
                        registration={register('reps')} error={errors.reps?.message} />
                </div>
                <div className="item-actions">
                    {/* type="button" para que no dispare el submit de /exercise */}
                    <button className="btn btn-outline" type="button" disabled={!isValid || loading}
                        onClick={handleSubmit(addToDraft)}>
                        Agregar a la lista
                    </button>
                    <button className="btn" type="submit" disabled={!isValid || loading}>
                        {loading ? 'Agregando...' : 'Agregar a la rutina'}
                    </button>
                </div>
            </form>

            {draft.length > 0 && (
                <>
                    <h3 className="section-sub">Lista para agregar</h3>
                    <ul className="item-list">
                        {draft.map((item) => (
                            <li className="item" key={item.exercise}>
                                <div>
                                    <h3>{item.name}</h3>
                                    <div className="item-meta"><span>{item.sets} series × {item.reps} repeticiones</span></div>
                                </div>
                                <div className="item-actions">
                                    <button className="btn btn-outline btn-sm" type="button" disabled={loading}
                                        onClick={() => removeFromDraft(item.exercise)}>
                                        Quitar
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            <button className="btn btn-block section-sub" type="button" disabled={draft.length === 0 || loading}
                onClick={saveDraft}>
                {loading ? 'Guardando...' : `Guardar lista (${draft.length})`}
            </button>
        </section>
    )
}

export default AddExerciseForm
