import FormField from './FormField'
import SelectField from './SelectField'

// Datos de la receta. El useForm vive en la page (el boton de guardar esta en otro panel)
const RecipeForm = ({ categoryOptions, register, errors }) => {
    return (
        <section className="panel" aria-labelledby="data-title">
            <h2 id="data-title">Datos de la receta</h2>
            <p className="muted">Nombre de 3 a 50 caracteres.</p>
            <div className="form-row">
                <FormField
                    id="recipe-name"
                    label="Nombre"
                    registration={register('name')}
                    error={errors.name?.message}
                />
                <SelectField
                    id="recipe-category"
                    label="Categoría"
                    options={categoryOptions}
                    placeholder="Elegí una categoría"
                    registration={register('category')}
                    error={errors.category?.message}
                />
            </div>
        </section>
    )
}

export default RecipeForm
