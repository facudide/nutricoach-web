import { Link } from 'react-router'

// Tarjeta de acceso a otra pantalla (inicio del entrenador y del admin)
const HubCard = ({ to, title, text }) => {
    return (
        <Link className="hub-card" to={to}>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="hub-go">Ir →</span>
        </Link>
    )
}

export default HubCard
