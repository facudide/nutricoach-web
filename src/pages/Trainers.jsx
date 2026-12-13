import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setUser } from '../features/auth.slice'
import CurrentTrainer from '../components/CurrentTrainer'
import TrainerCard from '../components/TrainerCard'
import Pager from '../components/Pager'
import EmptyState from '../components/EmptyState'
import SkeletonList from '../components/SkeletonList'
import ErrorAlert from '../components/ErrorAlert'

const Trainers = () => {

  // La lista solo la usa esta page: estado local, sin slice
  const [trainers, setTrainers] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [hiring, setHiring] = useState(false)
  const [hireError, setHireError] = useState('')

  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()

  // GET /users/trainers?page= devuelve { trainers, totalPages, currentPage }
  useEffect(() => {
    api.get('/users/trainers', { params: { page } })
      .then((response) => {
        setTrainers(response.data.trainers)
        setTotalPages(response.data.totalPages)
        setLoadError('')
      })
      .catch((error) => {
        setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [page])

  const changePage = (newPage) => {
    setLoading(true)
    setPage(newPage)
  }

  // PATCH /users/hireTrainer y despues GET /users/me.
  // G4: la respuesta del PATCH trae trainer como id y no populado, por eso no se hace setUser con ella.
  const handleHire = (trainerId) => {
    setHiring(true)
    setHireError('')

    api.patch('/users/hireTrainer', { trainerId })
      .then(() => api.get('/users/me'))
      .then((response) => {
        dispatch(setUser(response.data.user))
        toast.success('Ya tenés entrenador')
      })
      .catch((error) => {
        setHireError(getErrorMessage(error))
      })
      .finally(() => {
        setHiring(false)
      })
  }

  let list
  if (loading) {
    list = <SkeletonList listClass="item-list" count={4} label="Cargando entrenadores..." />
  } else if (loadError) {
    list = null
  } else if (trainers.length === 0) {
    list = (
      <EmptyState
        title="No hay entrenadores para mostrar"
        text="Todavía no hay entrenadores disponibles. Volvé a probar más tarde."
      />
    )
  } else {
    list = (
      <ul className="item-list">
        {trainers.map((trainer) => (
          <TrainerCard
            key={trainer._id}
            trainer={trainer}
            canHire={!user.trainer}
            hiring={hiring}
            onHire={handleHire}
          />
        ))}
      </ul>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Entrenadores</h1>
          <p>Elegí con quién entrenar. Podés tener un solo entrenador.</p>
        </div>
      </div>

      <div className="stack">
        <CurrentTrainer trainer={user.trainer} />

        <ErrorAlert message={loadError || hireError} />

        {list}
      </div>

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

export default Trainers
