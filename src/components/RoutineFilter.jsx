import SelectField from './SelectField'
import { muscleGroups } from '../config/muscleGroups'

// El estado de los filtros vive en la page. En rutinas el campo se llama "musclegroup" (todo en minuscula)
const RoutineFilter = ({ clientOptions, filters, onChange, onClear }) => {
    return (
        <form className="filter" aria-label="Filtrar rutinas">
            <SelectField
                id="f-client"
                name="client"
                label="Cliente"
                options={clientOptions}
                placeholder="Todos"
                value={filters.client}
                onChange={onChange}
            />
            <SelectField
                id="f-group"
                name="musclegroup"
                label="Grupo muscular"
                options={muscleGroups}
                placeholder="Todos"
                value={filters.musclegroup}
                onChange={onChange}
            />
            <button className="btn btn-outline" type="button" onClick={onClear}>Limpiar filtros</button>
        </form>
    )
}

export default RoutineFilter
