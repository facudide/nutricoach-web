// Paginacion: el back responde { <lista>, totalPages, currentPage }
const Pager = ({ currentPage, totalPages, onPrevious, onNext }) => {
    return (
        <nav className="pager" aria-label="Paginación">
            <button className="btn btn-outline btn-sm" type="button" disabled={currentPage <= 1} onClick={onPrevious}>
                Anterior
            </button>
            <span>Página {currentPage} de {totalPages}</span>
            <button className="btn btn-outline btn-sm" type="button" disabled={currentPage >= totalPages} onClick={onNext}>
                Siguiente
            </button>
        </nav>
    )
}

export default Pager
