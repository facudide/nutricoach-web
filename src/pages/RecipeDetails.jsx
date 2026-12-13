import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { buildFoodItem } from '../config/foods'
import FoodSearch from '../components/FoodSearch'
import RecipeFoodsTable from '../components/RecipeFoodsTable'
import MacrosSummary from '../components/MacrosSummary'
import RecipeMacrosChart from '../components/RecipeMacrosChart'
import ErrorAlert from '../components/ErrorAlert'
import SkeletonBlock from '../components/SkeletonBlock'

const RecipeDetails = () => {

  const { id } = useParams()

  // La receta la usa solo esta page: queda en estado local, no en el store
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [saving, setSaving] = useState(false)
  const [actionError, setActionError] = useState('')

  // GET /recipes/:id devuelve { recipe } (403 si no es del usuario, 404 si no existe)
  useEffect(() => {
    api.get(`/recipes/${id}`)
      .then((response) => {
        setRecipe(response.data.recipe)
      })
      .catch((error) => {
        setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  const handleAddFood = (food, grams) => {
    // Con un pedido en curso se ignoran nuevas acciones: si no, salen dos POST seguidos con la receta todavía sin actualizar
    if (saving) return

    setActionError('')

    // Regla de la UI: el contrato no dice si el back rechaza un alimento repetido
    if (recipe.foods.some((item) => item.fdcId === food.fdcId)) {
      setActionError('Ese alimento ya está en la receta. Quitalo primero para cambiar los gramos.')
      return
    }

    const newFood = buildFoodItem(food, grams)

    setSaving(true)

    // G6: este POST espera un ARRAY de alimentos, no un objeto
    api.post(`/recipes/${recipe._id}/foods`, [newFood])
      .then((response) => {
        // La receta de la respuesta ya trae los totalMacros recalculados por el back
        setRecipe(response.data.recipe)
        toast.success('Alimento agregado')
      })
      .catch((error) => {
        setActionError(getErrorMessage(error))
      })
      .finally(() => {
        setSaving(false)
      })
  }

  // La tabla avisa con el fdcId (la comparte NewRecipe); el DELETE necesita el _id del alimento guardado
  const handleRemoveFood = (fdcId) => {
    // Igual que al agregar: el segundo DELETE usaría un _id que ya no existe
    if (saving) return

    const food = recipe.foods.find((item) => item.fdcId === fdcId)

    setSaving(true)
    setActionError('')

    api.delete(`/recipes/${recipe._id}/foods/${food._id}`)
      .then((response) => {
        setRecipe(response.data.recipe)
        toast.success('Alimento quitado')
      })
      .catch((error) => {
        setActionError(getErrorMessage(error))
      })
      .finally(() => {
        setSaving(false)
      })
  }

  if (loading) {
    return (
      <main className="page">
        <div className="split">
          <SkeletonBlock className="skeleton-tall" label="Cargando receta..." />
          <SkeletonBlock className="skeleton-panel" />
        </div>
      </main>
    )
  }

  if (!recipe) {
    return (
      <main className="page">
        <ErrorAlert message={loadError} />
        <Link className="btn btn-outline" to="/recipes">Volver</Link>
      </main>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>{recipe.name}</h1>
          <div className="item-meta">
            <span className="chip">{recipe.origin === 'ai' ? 'Generada con IA' : 'Manual'}</span>
            <span className="muted">{recipe.foods.length} alimentos</span>
          </div>
        </div>
        <Link className="btn btn-outline" to="/recipes">Volver</Link>
      </div>

      <ErrorAlert message={actionError} />

      <div className="split">

        <div className="stack">
          <section className="panel" aria-labelledby="foods-title">
            <h2 id="foods-title">Alimentos</h2>
            <p className="muted">Los resultados vienen de la base de datos del USDA, en inglés.</p>
            <FoodSearch onAdd={handleAddFood} />
            <h3 className="section-sub">En esta receta</h3>
            {saving && <p className="muted">Guardando...</p>}
            <RecipeFoodsTable foods={recipe.foods} onRemove={handleRemoveFood} />
          </section>
        </div>

        <div className="stack">
          <section className="panel" aria-labelledby="totals-title">
            <h2 id="totals-title">Totales</h2>
            <MacrosSummary macros={recipe.totalMacros} twoColumns />
          </section>

          <section className="panel" aria-labelledby="chart-title">
            <h2 id="chart-title">Macros de la receta</h2>
            <RecipeMacrosChart macros={recipe.totalMacros} />
          </section>
        </div>

      </div>

    </main>
  )
}

export default RecipeDetails
