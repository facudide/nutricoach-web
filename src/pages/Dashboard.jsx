import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setRecipes } from '../features/recipes.slice'
import { useRecipeUsage } from '../hooks/useRecipeUsage'
import UsageReport from '../components/UsageReport'
import PlanChange from '../components/PlanChange'
import MacrosChart from '../components/MacrosChart'
import ErrorAlert from '../components/ErrorAlert'
import SkeletonBlock from '../components/SkeletonBlock'

// Inicio del cliente: informe de uso, cambio de plan y grafico de macros
const Dashboard = () => {

  const user = useSelector((state) => state.auth.user)
  const { used, usageLoading, usageError } = useRecipeUsage(user.plan)
  const [chartLoading, setChartLoading] = useState(true)
  const [chartError, setChartError] = useState('')
  const dispatch = useDispatch()

  // limit=50 es el maximo que acepta el back. Pisa items del store, pero Recipes.jsx vuelve a pedir su lista al montar
  useEffect(() => {
    api.get('/recipes', { params: { limit: 50 } })
      .then((response) => {
        dispatch(setRecipes(response.data))
        setChartError('')
      })
      .catch((error) => {
        setChartError(getErrorMessage(error))
      })
      .finally(() => {
        setChartLoading(false)
      })
  }, [dispatch])

  // Mientras carga (o si falla) no se monta el grafico: el store puede tener recetas viejas de otra pantalla
  let chart
  if (chartLoading) {
    chart = <SkeletonBlock className="skeleton-chart" label="Cargando gráfico..." />
  } else if (!chartError) {
    chart = <MacrosChart />
  }

  let report
  if (usageLoading) {
    report = <SkeletonBlock className="skeleton-panel" label="Cargando informe..." />
  } else if (!usageError) {
    report = <UsageReport plan={user.plan} used={used} />
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Hola, {user.name}</h1>
        </div>
      </div>

      <ErrorAlert message={usageError} />

      <div className="grid-2">
        {report}
        <PlanChange plan={user.plan} />
      </div>

      <ErrorAlert message={chartError} />

      {chart}

    </main>
  )
}

export default Dashboard
