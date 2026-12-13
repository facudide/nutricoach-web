import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { routineSchema } from '../validators/routines.validators'
import RoutineForm from '../components/RoutineForm'
import ExercisePicker from '../components/ExercisePicker'
import RoutineExercisesTable from '../components/RoutineExercisesTable'
import ErrorAlert from '../components/ErrorAlert'

const NewRoutine = () => {

  // Los ejercicios que se van sumando a la rutina son estado local hasta guardarla
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  // Locales y no en clients.slice: solo esta page los usa para armar los selects.
  // limit=50 es el tope del back: con el default (10) faltarian clientes y ejercicios en la lista
  const [clients, setClients] = useState([])
  const [clientsError, setClientsError] = useState('')
  const [exercises, setExercises] = useState([])
  const [exercisesError, setExercisesError] = useState('')

  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: joiResolver(routineSchema),
    mode: 'onChange',
    defaultValues: { name: '', client: '', musclegroup: '' }
  })

  useEffect(() => {
    api.get('/users/myClients', { params: { limit: 50 } })
      .then((response) => {
        setClients(response.data.clients)
      })
      .catch((error) => {
        setClientsError(getErrorMessage(error))
      })
  }, [])

  useEffect(() => {
    //ojo q en el back no se q fumamos y el endpoint devuelve envuelto en data.data 
    api.get('/exercises', { params: { limit: 50 } })
      .then((response) => {
        setExercises(response.data.data.exercises)
      })
      .catch((error) => {
        setExercisesError(getErrorMessage(error))
      })
  }, [])

  const clientOptions = clients.map((client) => ({
    value: client._id,
    label: `${client.name} ${client.surname}`,
  }))

  const exerciseOptions = exercises.map((exercise) => ({
    value: exercise._id,
    label: exercise.name,
  }))

  // Si el ejercicio ya estaba en el borrador se reemplaza: asi nunca se llega al 409 del back
  const handleAddExercise = (data) => {
    const exercise = exercises.find((item) => item._id === data.exercise)
    const newItem = { exercise, sets: data.sets, reps: data.reps }
    setItems([...items.filter((item) => item.exercise._id !== exercise._id), newItem])
  }

  const handleRemoveExercise = (exerciseId) => {
    setItems(items.filter((item) => item.exercise._id !== exerciseId))
  }

  // POST /routines con { name, musclegroup, client, exercises? }. El back responde 403 si el cliente
  // no es del entrenador y 404 si no existe
  const processForm = (data) => {
    setLoading(true)
    setServerError('')

    const body = { ...data }
    // exercises es opcional: sin ejercicios no se manda la clave (se pueden sumar despues desde el detalle)
    if (items.length > 0) {
      body.exercises = items.map((item) => ({
        exercise: item.exercise._id,
        sets: item.sets,
        reps: item.reps,
      }))
    }

    api.post('/routines', body)
      .then(() => {
        toast.success('Rutina creada')
        navigate('/routines')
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
          <h1>Nueva rutina</h1>
          <p>Elegí para quién es y armala con los ejercicios de la lista.</p>
        </div>
      </div>

      <ErrorAlert message={serverError || clientsError || exercisesError} />

      <div className="split">

        <div className="stack">
          <RoutineForm clientOptions={clientOptions} register={register} errors={errors} />

          <section className="panel" aria-labelledby="r-ex">
            <h2 id="r-ex">Ejercicios</h2>
            <p className="muted">Agregá los que quieras. Podés sumar más después desde el detalle.</p>
            <ExercisePicker exerciseOptions={exerciseOptions} onAdd={handleAddExercise} />
            <h3 className="section-sub">En esta rutina</h3>
            <RoutineExercisesTable items={items} onRemove={handleRemoveExercise} />
          </section>
        </div>

        <section className="panel" aria-labelledby="r-sum">
          <h2 id="r-sum">Resumen</h2>
          <p className="muted">
            Con {items.length} {items.length === 1 ? 'ejercicio' : 'ejercicios'}.
          </p>
          <button
            className="btn btn-block"
            type="button"
            disabled={!isValid || loading}
            onClick={handleSubmit(processForm)}
          >
            {loading ? 'Creando...' : 'Crear rutina'}
          </button>
        </section>

      </div>

    </main>
  )
}

export default NewRoutine
