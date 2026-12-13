import { getMuscleGroupLabel } from '../config/muscleGroups'

// Un ejercicio dentro de una rutina, con sus series y repeticiones
const RoutineExerciseRow = ({ item }) => {

    const { exercise, sets, reps } = item

    return (
        <li className="item">
            <div className="thumb thumb-sm" role="img" aria-label="Imagen del ejercicio">
                {exercise.imageUrl && <img src={exercise.imageUrl} alt="" />}
            </div>
            <div>
                <h3>{exercise.name}</h3>
                <div className="item-meta"><span className="chip">{getMuscleGroupLabel(exercise.muscleGroup)}</span></div>
            </div>
            <div className="sets">{sets} × {reps}<small>series × repeticiones</small></div>
        </li>
    )
}

export default RoutineExerciseRow
