import { Link } from 'react-router'

// "/" manda a cada rol a su inicio; si no hay sesion, ProtectedRoute lo manda al login
const NotFound = () => {
  return (
    <main className="notfound">
      <div>
        <div className="big404" role="img" aria-label="Error 404">
          <span>4</span>
          <span className="plate-zero"></span>
          <span>4</span>
        </div>
        <h1 className="visually-hidden">Página no encontrada</h1>
        <p>No encontramos la página que buscás.</p>
        <Link className="btn" to="/">Volver al inicio</Link>
      </div>
    </main>
  )
}

export default NotFound
