import AdminUserForm from '../components/AdminUserForm'

const AdminUsers = () => {

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Crear usuario</h1>
          <p>Para dar de alta entrenadores, clientes u otros administradores.</p>
        </div>
      </div>

      <AdminUserForm />

    </main>
  )
}

export default AdminUsers
