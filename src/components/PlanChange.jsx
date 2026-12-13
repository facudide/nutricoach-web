import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { PLUS_LIMIT } from '../config/plans'
import { setUser } from '../features/auth.slice'
import ErrorAlert from './ErrorAlert'
import PremiumModal from './PremiumModal'

// Solo se muestra a los usuarios plus: un premium no tiene a donde cambiar
const PlanChange = ({ plan }) => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')
    // Modal de confirmacion abierto/cerrado: el cambio es irreversible (no hay endpoint de baja)
    const [isConfirming, setIsConfirming] = useState(false)

    const dispatch = useDispatch()

    const startConfirming = () => {
        setServerError('')
        setIsConfirming(true)
    }

    // PATCH /users/plan (sin body) y despues GET /users/me.
    // G4: la respuesta del PATCH trae trainer como id y no populado, por eso no se hace setUser con ella.
    // Al actualizar el usuario en el store, el badge del Navbar y el informe de uso se actualizan solos.
    const handleChangePlan = () => {
        setLoading(true)
        setServerError('')

        api.patch('/users/plan')
            .then(() => api.get('/users/me'))
            .then((response) => {
                dispatch(setUser(response.data.user))
                toast.success('Ahora tenés el plan premium')
            })
            .catch((error) => {
                setServerError(getErrorMessage(error))
                setIsConfirming(false)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    if (plan !== 'plus') {
        return null
    }

    return (
        <section className="panel" aria-labelledby="plan-title">
            <h2 id="plan-title">Tu plan</h2>
            <p className="muted">Hoy estás en el plan plus.</p>
            <ul className="plan-list">
                <li>Plus: hasta {PLUS_LIMIT} recetas manuales.</li>
                <li>Premium: recetas manuales sin límite.</li>
            </ul>
            <ErrorAlert message={serverError} />
            <button className="btn btn-block" type="button" onClick={startConfirming}>
                Pasar a premium
            </button>
            {isConfirming && (
                <PremiumModal
                    loading={loading}
                    onConfirm={handleChangePlan}
                    onCancel={() => setIsConfirming(false)}
                />
            )}
        </section>
    )
}

export default PlanChange
