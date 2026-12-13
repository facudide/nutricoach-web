import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setRecipes } from '../features/recipes.slice'
import { useCategories } from '../hooks/useCategories'
import RecipeFilter from '../components/RecipeFilter'
import RecipeCard from '../components/RecipeCard'
import Pager from '../components/Pager'
import EmptyState from '../components/EmptyState'
import SkeletonList from '../components/SkeletonList'
import ErrorAlert from '../components/ErrorAlert'

const emptyFilters = { category: '', origin: '' }

const Recipes = () => {

  const [filters, setFilters] = useState(emptyFilters)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const { items: recipes, totalPages } = useSelector((state) => state.recipes)
  const { categories, categoriesError } = useCategories()
  const dispatch = useDispatch()

  // El back filtra y pagina: GET /recipes?page=&category=&origin= devuelve { recipes, totalPages, currentPage }
  // axios descarta los params undefined, asi un filtro vacio no viaja en la URL
  useEffect(() => {
    api.get('/recipes', {
      params: {
        page,
        category: filters.category || undefined,
        origin: filters.origin || undefined,
      }
    })
      .then((response) => {
        dispatch(setRecipes(response.data))
        setLoadError('')
      })
      .catch((error) => {
        setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [page, filters, dispatch])

  // Cada cambio que dispara una nueva consulta vuelve a mostrar "Cargando"
  const changePage = (newPage) => {
    setLoading(true)
    setPage(newPage)
  }

  // El name de cada select (category / origin) es la clave del filtro que cambia
  const handleFilterChange = (event) => {
    setLoading(true)
    setPage(1)
    setFilters({ ...filters, [event.target.name]: event.target.value })
  }

  const handleClearFilters = () => {
    setLoading(true)
    setPage(1)
    setFilters({ ...emptyFilters })
  }

  // Si se elimino la unica receta de la ultima pagina, se vuelve a la anterior
  const handleDeleted = () => {
    if (recipes.length === 1 && page > 1) {
      changePage(page - 1)
    }
  }

  let list
  if (loading) {
    list = <SkeletonList listClass="recipe-list" count={4} label="Cargando recetas..." />
  } else if (loadError) {
    // Si fallo la carga solo se muestra el ErrorAlert, sin lista vacia ni vieja
    list = null
  } else if (recipes.length === 0) {
    list = (
      <EmptyState
        title="No hay recetas para mostrar"
        text="Probá con otros filtros o armá una nueva receta."
        linkTo="/recipes/new"
        linkLabel="Crear receta"
      />
    )
  } else {
    list = (
      <ul className="recipe-list">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe._id} recipe={recipe} categories={categories} onDeleted={handleDeleted} />
        ))}
      </ul>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Mis recetas</h1>
        </div>
        <Link className="btn" to="/recipes/new">Nueva receta</Link>
      </div>

      <ErrorAlert message={loadError || categoriesError} />

      <RecipeFilter
        categories={categories}
        filters={filters}
        onChange={handleFilterChange}
        onClear={handleClearFilters}
      />

      {list}

      {totalPages > 1 && (
        <Pager
          currentPage={page}
          totalPages={totalPages}
          onPrevious={() => changePage(page - 1)}
          onNext={() => changePage(page + 1)}
        />
      )}

    </main>
  )
}

export default Recipes
