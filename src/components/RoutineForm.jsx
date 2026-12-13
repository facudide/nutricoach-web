import FormField from './FormField'
import SelectField from './SelectField'
import { muscleGroups } from '../config/muscleGroups'

// Datos de la rutina. El useForm vive en la page (el boton de crear esta en el panel de resumen)
const RoutineForm = ({ clientOptions, register, errors }) => {
    return (
        <section className="panel" aria-labelledby="r-data">
            <h2 id="r-data">Datos de la rutina</h2>
            <p className="muted">Nombre de 3 a 50 caracteres.</p>
            <FormField
                id="r-name"
                label="Nombre"
                registration={register('name')}
                error={errors.name?.message}
            />
            <div className="form-row">
                <SelectField
                    id="r-client"
                    label="Cliente"
                    options={clientOptions}
                    placeholder="Elegí un cliente"
                    registration={register('client')}
                    error={errors.client?.message}
                />
                <SelectField
                    id="r-group"
                    label="Grupo muscular"
                    options={muscleGroups}
                    placeholder="Elegí un grupo"
                    registration={register('musclegroup')}
                    error={errors.musclegroup?.message}
                />
            </div>
        </section>
    )
}

export default RoutineForm
