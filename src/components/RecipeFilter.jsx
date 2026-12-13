// El estado de los filtros vive en la page: este componente solo los muestra y avisa los cambios
const RecipeFilter = ({ categories, filters, onChange, onClear }) => {
    return (
        <form className="filter" aria-label="Filtrar recetas">
            <div className="field">
                <label htmlFor="filter-category">Categoría</label>
                <select className="select" id="filter-category" name="category" value={filters.category} onChange={onChange}>
                    <option value="">Todas</option>
                    {categories.map((category) => (
                        <option key={category._id} value={category._id}>{category.name}</option>
                    ))}
                </select>
            </div>

            <div className="field">
                <label htmlFor="filter-origin">Origen</label>
                <select className="select" id="filter-origin" name="origin" value={filters.origin} onChange={onChange}>
                    <option value="">Todos</option>
                    <option value="manual">Manual</option>
                    <option value="ai">Generada con IA</option>
                </select>
            </div>

            <button className="btn btn-outline" type="button" onClick={onClear}>Limpiar filtros</button>
        </form>
    )
}

export default RecipeFilter
