import { useSelector } from 'react-redux'
import HubCard from '../components/HubCard'

// Inicio del admin: accesos a lo que administra
const AdminHome = () => {

  const user = useSelector((state) => state.auth.user)

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Hola, {user.name}</h1>
        </div>
      </div>

      <section className="hub">
        <HubCard to="/categories" title="Categorías" text="Las categorías de las recetas." />
        <HubCard to="/exercises" title="Ejercicios" text="Alta, edición y baja de ejercicios." />
        <HubCard to="/adminUsers" title="Usuarios" text="Creá entrenadores y administradores." />
      </section>

    </main>
  )
}

export default AdminHome
