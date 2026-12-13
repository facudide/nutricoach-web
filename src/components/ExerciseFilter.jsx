import SelectField from './SelectField'
import { muscleGroups } from '../config/muscleGroups'

// En ejercicios el campo se llama "muscleGroup" (en rutinas es "musclegroup")
const ExerciseFilter = ({ value, onChange, onClear }) => {
    return (
        <form className="filter" aria-label="Filtrar ejercicios">
            <SelectField
                id="ex-group"
                name="muscleGroup"
                label="Grupo muscular"
                options={muscleGroups}
                placeholder="Todos"
                value={value}
                onChange={onChange}
            />
            <button className="btn btn-outline" type="button" onClick={onClear}>Limpiar filtro</button>
        </form>
    )
}

export default ExerciseFilter
