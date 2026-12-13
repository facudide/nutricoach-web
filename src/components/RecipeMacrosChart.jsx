import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

// Doughnut necesita solo ArcElement (mas Tooltip y Legend)
ChartJS.register(ArcElement, Tooltip, Legend)

const options = {
    plugins: {
        legend: {
            position: 'bottom',
        },
    },
}

// Recibe los macros por props: la receta vive en el estado local de la page, no en el store
const RecipeMacrosChart = ({ macros }) => {

    // Las calorias quedan afuera: estan en otra escala y aplastarian a los gramos
    if (macros.protein + macros.carbs + macros.fat === 0) {
        return <p className="muted">Agregá alimentos para ver el gráfico de macros.</p>
    }

    // Mismos colores que --protein, --carbs y --fat de styles.css (chart.js no lee variables CSS)
    const data = {
        labels: ['Proteínas (g)', 'Carbohidratos (g)', 'Grasas (g)'],
        datasets: [
            {
                data: [macros.protein, macros.carbs, macros.fat],
                backgroundColor: ['#2563c9', '#f0b400', '#2e9e5b'],
            },
        ],
    }

    return (
        <div className="chart-box">
            <Doughnut options={options} data={data} role="img" aria-label="Gráfico con los gramos de proteínas, carbohidratos y grasas de la receta" />
        </div>
    )
}

export default RecipeMacrosChart
