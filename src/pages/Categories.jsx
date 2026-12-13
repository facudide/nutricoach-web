import { useCategories } from '../hooks/useCategories'
import CategoryRow from '../components/CategoryRow'
import CategoryForm from '../components/CategoryForm'
import ErrorAlert from '../components/ErrorAlert'
import EmptyState from '../components/EmptyState'
import SkeletonList from '../components/SkeletonList'

const Categories = () => {

  // El hook hace GET /categories (son pocas, el back no las pagina) y las deja en el store;
  // CategoryForm y CategoryRow actualizan ese mismo store al crear, editar o borrar
  const { categories, categoriesError, categoriesLoading } = useCategories()

  let list
  if (categoriesLoading) {
    list = <SkeletonList listClass="item-list" count={4} label="Cargando categorías..." />
  } else if (categoriesError) {
    list = null
  } else if (categories.length === 0) {
    list = (
      <EmptyState
        title="Todavía no hay categorías"
        text="Creá la primera con el formulario."
      />
    )
  } else {
    list = (
      <ul className="item-list">
        {categories.map((category) => (
          <CategoryRow key={category._id} category={category} />
        ))}
      </ul>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Categorías</h1>
        </div>
      </div>

      <ErrorAlert message={categoriesError} />

      <div className="split">
        <div>{list}</div>

        <CategoryForm />
      </div>

    </main>
  )
}

export default Categories
