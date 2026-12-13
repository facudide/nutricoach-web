import MacrosSummary from './MacrosSummary'

// Los totales se calculan en el front a partir de los alimentos (el back los recalcula al guardar)
const RecipeTotals = ({ macros, foodsCount, disabled, loading, onSave }) => {
    return (
        <section className="panel" aria-labelledby="totals-title">
            <h2 id="totals-title">Totales</h2>
            <p className="muted">Suma de {foodsCount} {foodsCount === 1 ? 'alimento' : 'alimentos'}.</p>
            <MacrosSummary macros={macros} twoColumns />
            <button className="btn btn-block btn-spaced" type="button" disabled={disabled || loading} onClick={onSave}>
                {loading ? 'Guardando...' : 'Guardar receta'}
            </button>
        </section>
    )
}

export default RecipeTotals
