import { Chart as ChartJS } from 'chart.js'

// chart.js dibuja en un <canvas> y el CSS no llega ahí, por eso estos colores no se pueden
// escribir en styles.css. Se leen de sus variables (la paleta) y quedan como valores por defecto
// de todos los gráficos: así las pages no repiten colores de tema.
// Se importa en main.jsx después de App: ArcElement trae su borde blanco al registrarse,
// y hay que pisarlo cuando ya está registrado.
const styles = getComputedStyle(document.documentElement)
const getColor = (name) => styles.getPropertyValue(name).trim()

ChartJS.defaults.color = getColor('--ink-soft') // texto de leyendas y ejes
ChartJS.defaults.font.family = getColor('--font-body') // misma fuente que el resto de la app
ChartJS.defaults.borderColor = getColor('--line') // grillas y líneas de los ejes
ChartJS.defaults.elements.arc.borderColor = getColor('--surface') // separación entre porciones de las donas
