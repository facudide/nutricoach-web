import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import HubCard from '../components/HubCard'
import ClientsPlanChart from '../components/ClientsPlanChart'
import EmptyState from '../components/EmptyState'
import ErrorAlert from '../components/ErrorAlert'
import SkeletonBlock from '../components/SkeletonBlock'

// Inicio del entrenador: accesos a sus pantallas y un grafico de sus clientes
const TrainerHome = () => {

  const user = useSelector((state) => state.auth.user)

  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  // limit=50 es el tope del back: con el default (10) los conteos plus/premium
  // saldrian de una sola pagina y no de todos los clientes
  useEffect(() => {
    api.get('/users/myClients', { params: { limit: 50 } })
      .then((response) => {
        setClients(response.data.clients)
      })
      .catch((error) => {
        setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const plusCount = clients.filter((client) => client.plan === 'plus').length
  const premiumCount = clients.filter((client) => client.plan === 'premium').length

  let chart
  if (loading) {
    chart = <SkeletonBlock className="skeleton-donut" label="Cargando clientes..." />
  } else if (loadError) {
    chart = null
  } else if (clients.length === 0) {
    chart = (
      <EmptyState
        title="Todavía no tenés clientes"
        text="Cuando alguien te contrate, vas a ver acá su plan."
      />
    )
  } else {
    chart = <ClientsPlanChart plusCount={plusCount} premiumCount={premiumCount} />
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Hola, {user.name}</h1>
        </div>
      </div>

      <div className="stack">
        <section className="hub">
          <HubCard to="/myClients" title="Mis clientes" text="Quiénes te contrataron y con qué plan." />
          <HubCard to="/routines" title="Rutinas" text="Las rutinas que armaste para tus clientes." />
          <HubCard to="/routines/new" title="Nueva rutina" text="Armá una rutina para un cliente." />
          <HubCard to="/exercises" title="Ejercicios" text="El catálogo de ejercicios disponibles." />
        </section>

        <section className="panel" aria-labelledby="clients-chart-title">
          <h2 id="clients-chart-title">Tus clientes por plan</h2>
          <ErrorAlert message={loadError} />
          {chart}
        </section>
      </div>

    </main>
  )
}

export default TrainerHome
