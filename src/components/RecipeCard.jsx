import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { recipeSchema } from '../validators/recipes.validators'
import { updateRecipe, removeRecipe } from '../features/recipes.slice'
import FormField from './FormField'
import SelectField from './SelectField'
import MacrosSummary from './MacrosSummary'

// Una receta con tres estados locales: normal, editando y confirmando borrado
const RecipeCard = ({ recipe, categories, onDeleted }) => {

    const [isEditing, setIsEditing] = useState(false)
    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
    const [loading, setLoading] = useState(false)
    const [cardError, setCardError] = useState('')

    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(recipeSchema),
        mode: 'onChange',
        defaultValues: { name: recipe.name, category: recipe.category }
    })

    // El back devuelve la categoria como id: se busca su nombre en la lista del store
    const category = categories.find((item) => item._id === recipe.category)
    const categoryOptions = categories.map((item) => ({ value: item._id, label: item.name }))
    const originLabel = recipe.origin === 'ai' ? 'Generada con IA' : 'Manual'

    const startEditing = () => {
        setCardError('')
        setIsEditing(true)
    }

    const cancelEditing = () => {
        reset({ name: recipe.name, category: recipe.category })
        setCardError('')
        setIsEditing(false)
    }

    // PATCH /recipes/:id con { name, category }
    const processUpdate = (data) => {
        setLoading(true)
        setCardError('')

        api.patch(`/recipes/${recipe._id}`, data)
            .then((response) => {
                dispatch(updateRecipe(response.data.recipe))
                toast.success('Receta actualizada')
                setIsEditing(false)
            })
            .catch((error) => {
                setCardError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    // DELETE /recipes/:id
    const processDelete = () => {
        setLoading(true)
        setCardError('')

        api.delete(`/recipes/${recipe._id}`)
            .then(() => {
                dispatch(removeRecipe(recipe._id))
                toast.success('Receta eliminada')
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

    let actions
    if (isEditing) {
        actions = (
            <>
                <button className="btn btn-sm" type="button" disabled={!isValid || loading} onClick={handleSubmit(processUpdate)}>
                    Guardar
                </button>
                <button className="btn btn-outline btn-sm" type="button" onClick={cancelEditing}>Cancelar</button>
            </>
        )
    } else if (isConfirmingDelete) {
        actions = (
            <>
                <span className="confirm-text">¿Eliminar esta receta?</span>
                <button className="btn btn-danger btn-sm" type="button" disabled={loading} onClick={processDelete}>Sí, eliminar</button>
                <button className="btn btn-outline btn-sm" type="button" onClick={() => setIsConfirmingDelete(false)}>Cancelar</button>
            </>
        )
    } else {
        actions = (
            <>
                <Link className="btn btn-outline btn-sm" to={`/recipes/${recipe._id}`}>Ver detalle</Link>
                <button className="btn btn-outline btn-sm" type="button" onClick={startEditing}>Editar</button>
                <button className="btn btn-danger btn-sm" type="button" onClick={() => setIsConfirmingDelete(true)}>Eliminar</button>
            </>
        )
    }

    return (
        <li className="recipe">
            {isEditing ? (
                <div className="recipe-edit">
                    <FormField
                        id={`edit-name-${recipe._id}`}
                        label="Nombre"
                        registration={register('name')}
                        error={errors.name?.message}
                    />
                    <SelectField
                        id={`edit-category-${recipe._id}`}
                        label="Categoría"
                        options={categoryOptions}
                        placeholder="Elegí una categoría"
                        registration={register('category')}
                        error={errors.category?.message}
                    />
                    {cardError && <span className="field-error" role="alert">{cardError}</span>}
                </div>
            ) : (
                <div>
                    <h3>{recipe.name}</h3>
                    <div className="recipe-meta">
                        {category && <span className="chip">{category.name}</span>}
                        <span className="chip">{originLabel}</span>
                        <span className="muted">{recipe.foods.length} alimentos</span>
                    </div>
                    {cardError && <span className="field-error" role="alert">{cardError}</span>}
                </div>
            )}

            <MacrosSummary macros={recipe.totalMacros} />

            <div className="recipe-actions">
                {actions}
            </div>
        </li>
    )
}

export default RecipeCard
