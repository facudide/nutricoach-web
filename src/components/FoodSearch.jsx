import { useState } from 'react'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import ErrorAlert from './ErrorAlert'
import FoodResult from './FoodResult'

const MAX_RESULTS = 10

// Buscador USDA. Texto, resultados y estado de carga son locales.
// El back limita las busquedas (30 por minuto): se busca con el boton, no en cada tecla
const FoodSearch = ({ onAdd }) => {

    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [hasSearched, setHasSearched] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()

        setLoading(true)
        setError('')

        // GET /recipes/searchFood?query= devuelve un array de { fdcId, name, macrosPer100g }
        api.get('/recipes/searchFood', { params: { query: query.trim() } })
            .then((response) => {
                setResults(response.data.slice(0, MAX_RESULTS))
                setHasSearched(true)
            })
            .catch((searchError) => {
                setError(getErrorMessage(searchError))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <>
            <form className="search-row" onSubmit={handleSubmit}>
                <label className="visually-hidden" htmlFor="food-query">Buscar alimento</label>
                <input
                    className="input"
                    id="food-query"
                    name="query"
                    type="search"
                    placeholder="Ej: avocado"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
                <button className="btn" type="submit" disabled={query.trim() === '' || loading}>
                    {loading ? 'Buscando...' : 'Buscar'}
                </button>
            </form>

            <ErrorAlert message={error} />

            {hasSearched && results.length === 0 && (
                <p className="muted">No encontramos alimentos para esa búsqueda.</p>
            )}

            <ul className="recipe-list">
                {results.map((food) => (
                    <FoodResult key={food.fdcId} food={food} onAdd={onAdd} />
                ))}
            </ul>
        </>
    )
}

export default FoodSearch
