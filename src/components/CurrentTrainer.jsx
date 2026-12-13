import { Link } from 'react-router'
import Avatar from './Avatar'

// Render condicional: avisa que falta elegir entrenador, o muestra el que ya tiene.
// trainer viene de user.trainer: en GET /users/me esta populado { _id, name, surname, imageURL, price }
const CurrentTrainer = ({ trainer }) => {

    if (!trainer) {
        return <div className="alert alert-info" role="status">Todavía no tenés entrenador. Elegí uno de la lista.</div>
    }

    // G4: justo despues del login user.trainer es solo el id (string) hasta que Container termina GET /users/me
    if (typeof trainer === 'string') {
        return <p className="muted">Cargando tu entrenador...</p>
    }

    return (
        <section className="panel current" aria-labelledby="current-title">
            <Avatar name={trainer.name} surname={trainer.surname} imageURL={trainer.imageURL} large />
            <div>
                <h2 id="current-title">Tu entrenador es {trainer.name} {trainer.surname}</h2>
                <p className="muted">$ {trainer.price.toLocaleString('es-UY')}.</p>
                <p className="muted"><Link to="/my-routines">Ver mis rutinas</Link></p>
            </div>
        </section>
    )
}

export default CurrentTrainer
