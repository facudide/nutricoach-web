import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setClients } from '../features/clients.slice'
import ClientCard from '../components/ClientCard'
import Pager from '../components/Pager'
import EmptyState from '../components/EmptyState'
import SkeletonList from '../components/SkeletonList'
import ErrorAlert from '../components/ErrorAlert'

const MyClients = () => {

  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const { items: clients, totalPages } = useSelector((state) => state.clients)
  const dispatch = useDispatch()

  useEffect(() => {
    api.get('/users/myClients', { params: { page } })
      .then((response) => {
        dispatch(setClients(response.data))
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
    list = <SkeletonList listClass="item-list" count={4} label="Cargando clientes..." />
  } else if (loadError) {
    list = null
  } else if (clients.length === 0) {
    list = (
      <EmptyState
        title="Todavía no tenés clientes"
        text="Cuando alguien te contrate, va a aparecer acá."
      />
    )
  } else {
    list = (
      <ul className="item-list">
        {clients.map((client) => (
          <ClientCard key={client._id} client={client} />
        ))}
      </ul>
    )
  }

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Mis clientes</h1>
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

export default MyClients
