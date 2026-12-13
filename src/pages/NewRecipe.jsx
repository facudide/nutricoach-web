import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { Link, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { PLUS_LIMIT } from '../config/plans'
import { buildFoodItem } from '../config/foods'
import { recipeSchema } from '../validators/recipes.validators'
import { useCategories } from '../hooks/useCategories'
import { useRecipeUsage } from '../hooks/useRecipeUsage'
import RecipeForm from '../components/RecipeForm'
import FoodSearch from '../components/FoodSearch'
import RecipeFoodsTable from '../components/RecipeFoodsTable'
import RecipeTotals from '../components/RecipeTotals'
import AiRecipeForm from '../components/AiRecipeForm'
import ErrorAlert from '../components/ErrorAlert'

const NewRecipe = () => {

  const user = useSelector((state) => state.auth.user)

  // Los alimentos que se van sumando a la receta son estado local hasta guardarla
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const navigate = useNavigate()
  const { categories, categoriesError } = useCategories()
  const categoryOptions = categories.map((category) => ({ value: category._id, label: category.name }))

  // El hook vuelve a pedir el conteo al montar: manualCount solo se actualiza al pasar por el Dashboard
  // y, si se recarga directo en /recipes/new, valdría 0 y el bloqueo no se activaría
  const { used, usageLoading, usageError } = useRecipeUsage(user.plan)

  // Bloqueo solo para plus y solo con el conteo confirmado.
  // Si el pedido falla (usageError) no se bloquea: el 409 del back sigue siendo la defensa final
  const isPlus = user.plan === 'plus'
  const limitReached = isPlus && !usageLoading && !usageError && used >= PLUS_LIMIT
  // Mientras se cuenta no se sabe si queda cupo: el guardado manual espera (la IA no depende del conteo)
  const checkingLimit = isPlus && usageLoading

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: joiResolver(recipeSchema),
    mode: 'onChange',
    defaultValues: { name: '', category: '' }
  })

  // Si el alimento ya estaba, se reemplaza
  const handleAddFood = (food, grams) => {
    const newFood = buildFoodItem(food, grams)
    setFoods([...foods.filter((item) => item.fdcId !== food.fdcId), newFood])
  }

  const handleRemoveFood = (fdcId) => {
    setFoods(foods.filter((item) => item.fdcId !== fdcId))
  }

  // Los totales se suman a partir de los alimentos
  const totals = foods.reduce(
    (sum, food) => ({
      calories: sum.calories + food.calories,
      protein: sum.protein + food.protein,
      carbs: sum.carbs + food.carbs,
      fat: sum.fat + food.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  )

  // POST /recipes con { name, category, foods }. En plan plus el back responde 409 al llegar a 4 manuales
  const processForm = (data) => {
    setLoading(true)
    setServerError('')

    api.post('/recipes', { ...data, foods })
      .then(() => {
        toast.success('Receta creada')
        navigate('/recipes')
      })
      .catch((error) => {
        setServerError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Nueva receta</h1>
          <p>Buscá alimentos, poné los gramos y los totales se calculan solos.</p>
        </div>
      </div>

      <ErrorAlert message={serverError || categoriesError || usageError} />

      {limitReached && (
        <div className="alert alert-info" role="status">
          Llegaste al límite de {PLUS_LIMIT} recetas manuales del plan plus.{' '}
          <Link to="/dashboard">Mejorá tu plan desde el Dashboard</Link> para seguir creando.
          Las recetas generadas con IA siguen disponibles.
        </div>
      )}
      {checkingLimit && <p className="muted">Verificando tu límite de recetas...</p>}

      <div className="split">

        <div className="stack">
          <RecipeForm categoryOptions={categoryOptions} register={register} errors={errors} />

          <section className="panel" aria-labelledby="foods-title">
            <h2 id="foods-title">Alimentos</h2>
            <p className="muted">Los resultados vienen de la base de datos del USDA, en inglés.</p>
            <FoodSearch onAdd={handleAddFood} />
            <h3 className="section-sub">En esta receta</h3>
            <RecipeFoodsTable foods={foods} onRemove={handleRemoveFood} />
          </section>
        </div>

        <div className="stack">
          <RecipeTotals
            macros={totals}
            foodsCount={foods.length}
            disabled={!isValid || foods.length === 0 || limitReached || checkingLimit}
            loading={loading}
            onSave={handleSubmit(processForm)}
          />
          <AiRecipeForm categoryOptions={categoryOptions} />
        </div>

      </div>

    </main>
  )
}

export default NewRecipe
