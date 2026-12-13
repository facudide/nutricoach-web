import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setRoutines } from '../features/routines.slice'
import RoutineCard from '../components/RoutineCard'
import Pager from '../components/Pager'
import EmptyState from '../components/EmptyState'
import SkeletonList from '../components/SkeletonList'
import ErrorAlert from '../components/ErrorAlert'

const RoutinesClient = () => {

  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const { items: routines, totalPages } = useSelector((state) => state.routines)
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()

  // G4: /users/me trae trainer populado; justo despues del login es solo un id (sin name)
  // y el nombre aparece cuando Container termina su GET /users/me
  const trainer = user.trainer
  const trainerName = trainer && trainer.name ? `${trainer.name} ${trainer.surname}` : ''

  useEffect(() => {
    api.get('/routines', { params: { page } })
      .then((response) => {
        dispatch(setRoutines(response.data))
        setLoadError('')
      })
      .catch((error) => {
        setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [page, dispatch])

  const changePage = (newPage) => {
    setLoading(true)
    setPage(newPage)
  }

  let list
  if (loading) {
    list = <SkeletonList listClass="item-list" count={4} label="Cargando rutinas..." />
  } else if (loadError) {
    list = null
  } else if (routines.length === 0 && !trainer) {
    // Sin entrenador no puede haber rutinas: se lo manda a elegir uno
    list = (
      <EmptyState
        title="Primero elegí un entrenador"
        text="Las rutinas las arma tu entrenador."
        linkTo="/trainers"
        linkLabel="Ver entrenadores"
      />
    )
  } else if (routines.length === 0) {
    list = (
      <EmptyState
        title="Todavía no tenés rutinas"
        text={`${trainerName || 'Tu entrenador'} todavía no te asignó ninguna.`}
      />
    )
  } else {
    list = (
      <ul className="item-list">
        {routines.map((routine) => (
          <RoutineCard
            key={routine._id}
            routine={routine}
            role="client"
            trainerName={trainerName}
          />
        ))}
      </ul>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Mis rutinas</h1>
        </div>
      </div>

      <ErrorAlert message={loadError} />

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

export default RoutinesClient
