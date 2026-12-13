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

const ClientsPlanChart = ({ plusCount, premiumCount }) => {

    const data = {
        labels: ['Plus', 'Premium'],
        datasets: [
            {
                data: [plusCount, premiumCount],
                // Plus con --line-strong y premium con --accent (igual que el badge)
                backgroundColor: ['#62788f', '#3ddc97'],
            },
        ],
    }

    return (
        <div className="chart-box">
            <Doughnut options={options} data={data} />
        </div>
    )
}

export default ClientsPlanChart
