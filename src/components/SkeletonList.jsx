// para dibujar lo que va a llegar de la api pero vacio, para que no te rompa los ojos un "cargando datos" como si fuera 2012
const SkeletonList = ({ listClass, count, label }) => {
    const items = []
    for (let i = 0; i < count; i++) {
        items.push(<li key={i} className="skeleton" />)
    }

    return (
        <div role="status">
            <span className="visually-hidden">{label}</span>
            <ul className={listClass} aria-hidden="true">
                {items}
            </ul>
        </div>
    )
}

export default SkeletonList
