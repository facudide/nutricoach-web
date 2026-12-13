import { useSelector } from 'react-redux'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import EmptyState from './EmptyState'

// Se registran solo las piezas que usa un grafico de barras
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const options = {
    responsive: true,
    plugins: {
        legend: {
            display: false,
        },
    },
    scales: {
        x: {
            ticks: {
                // nombres derechos y cortados para que no se pisen; el tooltip muestra el nombre completo
                maxRotation: 0,
                autoSkip: false,
                callback: function (value) {
                    const label = this.getLabelForValue(value)
                    return label.length > 14 ? label.slice(0, 14) + '…' : label
                },
            },
        },
    },
}

// Solo lee las recetas del store
const MacrosChart = () => {

    const recipes = useSelector((state) => state.recipes.items)

    // Mismos colores que --protein, --carbs y --fat de styles.css (chart.js no lee variables CSS)
    const data = {
        labels: recipes.map((recipe) => recipe.name),
        datasets: [
            {
                label: 'Proteínas (g)',
                data: recipes.map((recipe) => recipe.totalMacros.protein),
                backgroundColor: '#2563c9',
            },
            {
                label: 'Carbohidratos (g)',
                data: recipes.map((recipe) => recipe.totalMacros.carbs),
                backgroundColor: '#f0b400',
            },
            {
                label: 'Grasas (g)',
                data: recipes.map((recipe) => recipe.totalMacros.fat),
                backgroundColor: '#2e9e5b',
            },
        ],
    }

    if (recipes.length === 0) {
        return (
            <EmptyState
                title="Todavía no hay macros para mostrar"
                text="Armá tu primera receta y vas a ver acá cuánto aporta."
                linkTo="/recipes/new"
                linkLabel="Crear receta"
            />
        )
    }

    return (
        <section className="panel" aria-labelledby="chart-title">
            <h2 id="chart-title">Macros por receta</h2>
            <p className="muted">Gramos de cada macro por receta.</p>
            <Bar options={options} data={data} role="img" aria-label="Gráfico de barras con los macros de cada receta" />
            <div className="legend">
                <span className="c-protein"><i className="dot"></i>Proteínas</span>
                <span className="c-carbs"><i className="dot"></i>Carbohidratos</span>
                <span className="c-fat"><i className="dot"></i>Grasas</span>
            </div>
        </section>
    )
}

export default MacrosChart
