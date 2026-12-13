import { Link } from 'react-router'

// Se muestra en lugar de una lista vacia (o de un filtro sin resultados). El link es opcional
const EmptyState = ({ title, text, linkTo, linkLabel }) => {
    return (
        <div className="panel empty">
            <h2>{title}</h2>
            <p>{text}</p>
            {linkTo && <Link className="btn" to={linkTo}>{linkLabel}</Link>}
        </div>
    )
}

export default EmptyState
