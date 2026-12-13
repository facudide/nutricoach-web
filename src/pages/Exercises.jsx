import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setExercises } from '../features/exercises.slice'
import ExerciseFilter from '../components/ExerciseFilter'
import ExerciseCard from '../components/ExerciseCard'
import ExerciseForm from '../components/ExerciseForm'
import Pager from '../components/Pager'
import EmptyState from '../components/EmptyState'
import SkeletonList from '../components/SkeletonList'
import ErrorAlert from '../components/ErrorAlert'

const Exercises = () => {

  const role = useSelector((state) => state.auth.user.role)
  const isAdmin = role === 'admin'

  const [muscleGroup, setMuscleGroup] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  // Sube cuando el admin crea o elimina un ejercicio, para volver a pedir la lista
  const [reloadCount, setReloadCount] = useState(0)

  const { items: exercises, totalPages } = useSelector((state) => state.exercises)
  const dispatch = useDispatch()

  // El back filtra y pagina. Viene doblemente envuelto (G5): response.data.data = { exercises, totalPages, currentPage }
  // muscleGroup vacio se descarta con undefined: cualquier param extra viaja como filtro de Mongo (G8)
  useEffect(() => {
    api.get('/exercises', {
      params: {
        page,
        muscleGroup: muscleGroup || undefined,
      }
    })
      .then((response) => {
        dispatch(setExercises(response.data.data))
        setLoadError('')
      })
      .catch((error) => {
        setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [page, muscleGroup, reloadCount, dispatch])

  // Cada cambio que dispara una nueva consulta vuelve a mostrar "Cargando"
  const changePage = (newPage) => {
    setLoading(true)
    setPage(newPage)
  }

  const handleFilterChange = (event) => {
    setLoading(true)
    setPage(1)
    setMuscleGroup(event.target.value)
  }

  const handleClearFilter = () => {
    // Sin filtro ni cambio de pagina el useEffect no corre y "Cargando" no se iria nunca
    if (muscleGroup === '' && page === 1) return

    setLoading(true)
    setPage(1)
    setMuscleGroup('')
  }

  // Al crear, el back decide en que pagina cae el ejercicio nuevo; al borrar, los de la pagina
  // siguiente se corren una posicion. En los dos casos se vuelve a pedir la lista
  const reloadList = () => {
    setLoading(true)
    setReloadCount(reloadCount + 1)
  }

  // Si se elimino el unico ejercicio de la ultima pagina, se vuelve a la anterior
  const handleDeleted = () => {
    if (exercises.length === 1 && page > 1) {
      changePage(page - 1)
      return
    }

    reloadList()
  }

  //aca usamos let para que deje reasignar la variable 
  let list
  if (loading) { list = <SkeletonList listClass="ex-grid" count={8} label="Cargando ejercicios..." />}

  else if (loadError) { list = null } // Si fallo la carga solo se muestra el ErrorAlert, sin lista vacia ni vieja
    
  else if (exercises.length === 0) { list = <EmptyState title="No hay ejercicios para mostrar" text="Probá con otro grupo muscular." />} 
  else { list = (
      <ul className="ex-grid">
        {exercises.map((exercise) => (
          <ExerciseCard key={exercise._id} exercise={exercise} isAdmin={isAdmin} onDeleted={handleDeleted} />
        ))}
      </ul>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Ejercicios</h1>
        </div>
      </div>

      <div className="split">
        <section aria-label="Lista de ejercicios">
          <ErrorAlert message={loadError} />

          <ExerciseFilter
            value={muscleGroup}
            onChange={handleFilterChange}
            onClear={handleClearFilter}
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
        </section>

        {isAdmin && <ExerciseForm onCreated={reloadList} />}
      </div>

    </main>
  )
}

export default Exercises
