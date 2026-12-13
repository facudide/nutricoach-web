import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { routineExerciseSchema } from '../validators/routines.validators'
import FormField from './FormField'
import SelectField from './SelectField'

// Elige un ejercicio con sus series y repeticiones para sumarlo a la rutina que se esta armando.
// Tiene su propio useForm (no comparte el de la page, que valida los datos de la rutina).
// Es un form propio (no anidado) para que Enter en series o reps tambien agregue el ejercicio
const ExercisePicker = ({ exerciseOptions, onAdd }) => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(routineExerciseSchema),
        mode: 'onChange',
        defaultValues: { exercise: '', sets: '', reps: '' }
    })

    // data ya viene validado y con sets y reps convertidos a numero por Joi
    const processForm = (data) => {
        onAdd(data)
        reset()
    }

    return (
        <form noValidate onSubmit={handleSubmit(processForm)}>
            <div className="form-row">
                <SelectField
                    id="p-ex"
                    label="Ejercicio"
                    options={exerciseOptions}
                    placeholder="Elegí un ejercicio"
                    registration={register('exercise')}
                    error={errors.exercise?.message}
                />
                <div className="form-row">
                    <FormField
                        id="p-sets"
                        label="Series"
                        type="number"
                        registration={register('sets')}
                        error={errors.sets?.message}
                    />
                    <FormField
                        id="p-reps"
                        label="Reps"
                        type="number"
                        registration={register('reps')}
                        error={errors.reps?.message}
                    />
                </div>
            </div>
            <button className="btn btn-outline" type="submit" disabled={!isValid}>
                Agregar ejercicio
            </button>
        </form>
    )
}

export default ExercisePicker
