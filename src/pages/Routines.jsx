import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setRoutines } from '../features/routines.slice'
import RoutineFilter from '../components/RoutineFilter'
import RoutineCard from '../components/RoutineCard'
import Pager from '../components/Pager'
import EmptyState from '../components/EmptyState'
import SkeletonList from '../components/SkeletonList'
import ErrorAlert from '../components/ErrorAlert'

const emptyFilters = { client: '', musclegroup: '' }

const Routines = () => {

  const [filters, setFilters] = useState(emptyFilters)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  // Local y no en clients.slice: solo esta page lo usa para mostrar nombres, y aca
  // necesitamos todos los clientes (no la pagina de MyClients que haya quedado en Redux)
  const [clients, setClients] = useState([])
  const [clientsError, setClientsError] = useState('')

  // La lista va a Redux porque RoutinesClient tambien la lee
  const { items: routines, totalPages } = useSelector((state) => state.routines)
  const dispatch = useDispatch()

  useEffect(() => {
    // Los filtros se agregan solo si tienen valor: el back los usa tal cual en Mongo,
    // y un client vacio (?client=) falla al castearlo a ObjectId (500). axios no descarta los ""
    const params = { page }
    if (filters.client) {
      params.client = filters.client
    }
    if (filters.musclegroup) {
      params.musclegroup = filters.musclegroup
    }

    api.get('/routines', { params })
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
  }, [page, filters, dispatch])

  // El listado de rutinas trae el cliente como id (sin populate). limit=50 es el tope
  // del back: con el default (10) los clientes de mas no tendrian nombre en la tarjeta
  useEffect(() => {
    api.get('/users/myClients', { params: { limit: 50 } })
      .then((response) => {
        setClients(response.data.clients)
      })
      .catch((error) => {
        setClientsError(getErrorMessage(error))
      })
  }, [])

  const changePage = (newPage) => {
    setLoading(true)
    setPage(newPage)
  }

  // El name de cada select (client / musclegroup) es la clave del filtro que cambia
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

  // Si se elimino la unica rutina de la ultima pagina, se vuelve a la anterior
  const handleDeleted = () => {
    if (routines.length === 1 && page > 1) {
      changePage(page - 1)
    }
  }

  const getClientName = (clientId) => {
    const client = clients.find((item) => item._id === clientId)
    return client ? `${client.name} ${client.surname}` : 'Sin datos'
  }

  const clientOptions = clients.map((client) => ({
    value: client._id,
    label: `${client.name} ${client.surname}`,
  }))

  let list
  if (loading) {
    list = <SkeletonList listClass="item-list" count={4} label="Cargando rutinas..." />
  } else if (loadError) {
    // Si fallo la carga solo se muestra el ErrorAlert, sin lista vacia ni vieja
    list = null
  } else if (routines.length === 0) {
    list = (
      <EmptyState
        title="No hay rutinas para mostrar"
        text="Probá con otros filtros o creale una rutina a un cliente."
        linkTo="/routines/new"
        linkLabel="Crear rutina"
      />
    )
  } else {
    list = (
      <ul className="item-list">
        {routines.map((routine) => (
          <RoutineCard
            key={routine._id}
            routine={routine}
            role="trainer"
            clientName={getClientName(routine.client)}
            onDeleted={handleDeleted}
          />
        ))}
      </ul>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Rutinas</h1>
        </div>
        <Link className="btn" to="/routines/new">Nueva rutina</Link>
      </div>

      <ErrorAlert message={loadError || clientsError} />

      <RoutineFilter
        clientOptions={clientOptions}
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

export default Routines
