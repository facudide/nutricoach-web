import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { removeRoutine } from '../features/routines.slice'
import RoutineExerciseRow from '../components/RoutineExerciseRow'
import AddExerciseForm from '../components/AddExerciseForm'
import ErrorAlert from '../components/ErrorAlert'
import EmptyState from '../components/EmptyState'
import { getMuscleGroupLabel } from '../config/muscleGroups'

const RoutineDetails = () => {

  const role = useSelector((state) => state.auth.user.role)
  const isTrainer = role === 'trainer'
  const backPath = isTrainer ? '/routines' : '/my-routines'

  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // La rutina es local: solo esta page la usa y se pide por el id de la URL
  const [routine, setRoutine] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  // Sube 1 cada vez que se agrega un ejercicio, para que el useEffect vuelva a pedir la rutina
  const [reloadCount, setReloadCount] = useState(0)

  // Opciones del select de AddExerciseForm (solo el entrenador las necesita)
  const [exercises, setExercises] = useState([])
  const [exercisesError, setExercisesError] = useState('')

  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  // GET /routines/:id viene populada: trainer y client con name y surname, y cada ejercicio con sus datos
  // Al recargar no se pone loading en true, así la lista no desaparece mientras se actualiza
  useEffect(() => {
    api.get(`/routines/${id}`)
      .then((response) => {
        setRoutine(response.data.routine)
        setLoadError('')
      })
      .catch((error) => {
        // 403 si la rutina no es suya, 404 si no existe
        setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id, reloadCount])

  // Local y no en Redux: solo esta page lo usa. limit=50 es el tope del back; con el
  // default (10) el select mostraría apenas los primeros ejercicios
  useEffect(() => {
    if (!isTrainer) return

    // G5: la lista de ejercicios viene doblemente envuelta (data.data.exercises)
    api.get('/exercises', { params: { limit: 50 } })
      .then((response) => {
        setExercises(response.data.data.exercises)
      })
      .catch((error) => {
        setExercisesError(getErrorMessage(error))
      })
  }, [isTrainer])

  const processDelete = () => {
    setDeleting(true)
    setDeleteError('')

    api.delete(`/routines/${id}`)
      .then(() => {
        // Se saca también de la lista que está en Redux, igual que en RoutineCard
        dispatch(removeRoutine(id))
        toast.success('Rutina eliminada')
        navigate('/routines')
      })
      .catch((error) => {
        setDeleteError(getErrorMessage(error))
        setIsConfirmingDelete(false)
      })
      .finally(() => {
        setDeleting(false)
      })
  }

  const exerciseOptions = exercises.map((exercise) => ({
    value: exercise._id,
    label: exercise.name,
  }))

  if (loading) {
    return (
      <main className="page">
        <p className="muted">Cargando rutina...</p>
      </main>
    )
  }

  // Si la rutina no se pudo cargar solo se muestra el error y el link para volver
  if (loadError) {
    return (
      <main className="page">
        <ErrorAlert message={loadError} />
        <Link className="btn btn-outline" to={backPath}>Volver</Link>
      </main>
    )
  }

  const owner = isTrainer
    ? `Cliente: ${routine.client.name} ${routine.client.surname}`
    : `Entrenador: ${routine.trainer.name} ${routine.trainer.surname}`

  let deleteActions
  if (isConfirmingDelete) {
    deleteActions = (
      <>
        <span className="confirm-text">¿Eliminar esta rutina?</span>
        <button className="btn btn-danger" type="button" disabled={deleting} onClick={processDelete}>Sí, eliminar</button>
        <button className="btn btn-outline" type="button" onClick={() => setIsConfirmingDelete(false)}>Cancelar</button>
      </>
    )
  } else {
    deleteActions = <button className="btn btn-danger" type="button" onClick={() => setIsConfirmingDelete(true)}>Eliminar rutina</button>
  }

  // Rutina sin ejercicios: el texto cambia según quién la mira
  let exercisesPanel
  if (routine.exercises.length === 0) {
    exercisesPanel = (
      <EmptyState
        title="Esta rutina todavía no tiene ejercicios"
        text={isTrainer ? 'Agregalos con el formulario.' : 'Tu entrenador todavía no cargó ejercicios.'}
      />
    )
  } else {
    exercisesPanel = (
      <section className="panel" aria-labelledby="ex-title">
        <h2 id="ex-title">Ejercicios</h2>
        <p className="muted">{routine.exercises.length} ejercicios en esta rutina.</p>
        <ul className="item-list">
          {routine.exercises.map((item) => (
            <RoutineExerciseRow key={item.exercise._id} item={item} />
          ))}
        </ul>
      </section>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>{routine.name}</h1>
          <div className="item-meta">
            {/* G7: en la rutina el campo es musclegroup, con g minúscula */}
            <span className="chip">{getMuscleGroupLabel(routine.musclegroup)}</span>
            <span>{owner}</span>
          </div>
        </div>
        <div className="item-actions">
          <Link className="btn btn-outline" to={backPath}>Volver</Link>
          {isTrainer && deleteActions}
        </div>
      </div>

      <ErrorAlert message={deleteError || exercisesError} />

      <div className="split">
        {exercisesPanel}

        {isTrainer && (
          <AddExerciseForm
            routineId={id}
            exerciseOptions={exerciseOptions}
            onAdded={() => setReloadCount(reloadCount + 1)}
          />
        )}
      </div>

    </main>
  )
}

export default RoutineDetails
