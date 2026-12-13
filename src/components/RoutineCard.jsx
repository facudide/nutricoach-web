import { useState } from 'react'
import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { removeRoutine } from '../features/routines.slice'
import { getMuscleGroupLabel } from '../config/muscleGroups'

// Una rutina de la lista. role: 'client' (solo mira) o 'trainer' (tambien puede eliminar)
// clientName y onDeleted los pasa la page del trainer (Routines); trainerName, la del cliente (RoutinesClient)
// El listado del back trae trainer y client como id, por eso el nombre llega ya armado desde la page
const RoutineCard = ({ routine, role, clientName, trainerName, onDeleted }) => {

    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
    const [loading, setLoading] = useState(false)
    const [cardError, setCardError] = useState('')

    const dispatch = useDispatch()

    const isTrainer = role === 'trainer'
    const owner = isTrainer ? `Cliente: ${clientName}` : `Entrenador: ${trainerName}`

    const processDelete = () => {
        setLoading(true)
        setCardError('')

        api.delete(`/routines/${routine._id}`)
            .then(() => {
                dispatch(removeRoutine(routine._id))
                toast.success('Rutina eliminada')
                onDeleted()
            })
            .catch((error) => {
                setCardError(getErrorMessage(error))
                setIsConfirmingDelete(false)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    let actions
    if (!isTrainer) {
        actions = <Link className="btn btn-outline btn-sm" to={`/routines/${routine._id}`}>Ver rutina</Link>
    } else if (isConfirmingDelete) {
        actions = (
            <>
                <span className="confirm-text">¿Eliminar esta rutina?</span>
                <button className="btn btn-danger btn-sm" type="button" disabled={loading} onClick={processDelete}>Sí, eliminar</button>
                <button className="btn btn-outline btn-sm" type="button" onClick={() => setIsConfirmingDelete(false)}>Cancelar</button>
            </>
        )
    } else {
        actions = (
            <>
                <Link className="btn btn-outline btn-sm" to={`/routines/${routine._id}`}>Ver</Link>
                <button className="btn btn-danger btn-sm" type="button" onClick={() => setIsConfirmingDelete(true)}>Eliminar</button>
            </>
        )
    }

    return (
        <li className="item">
            <div className="count"><b>{routine.exercises.length}</b>ejercicios</div>
            <div>
                <h3><Link to={`/routines/${routine._id}`}>{routine.name}</Link></h3>
                <div className="item-meta">
                    <span className="chip">{getMuscleGroupLabel(routine.musclegroup)}</span>
                    <span>{owner}</span>
                </div>
                {cardError && <span className="field-error" role="alert">{cardError}</span>}
            </div>
            <div className="item-actions">
                {actions}
            </div>
        </li>
    )
}

export default RoutineCard
