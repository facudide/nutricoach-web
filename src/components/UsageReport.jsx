import { PLUS_LIMIT } from '../config/plans'

// plus: cuantas recetas manuales usó sobre el límite. premium: solo la cantidad
const UsageReport = ({ plan, used }) => {

    if (plan === 'premium') {
        return (
            <section className="panel" aria-labelledby="usage-title">
                <h2 id="usage-title">Recetas creadas</h2>
                <p className="muted">Plan premium: sin límite de recetas manuales.</p>
                <p className="usage-count">{used} <small>recetas</small></p>
            </section>
        )
    }

    const percentage = Math.round((used / PLUS_LIMIT) * 100)
    // un disco por cada receta posible: true = usado, false = libre
    const slots = Array.from({ length: PLUS_LIMIT }, (_, index) => index < used)

    return (
        <section className="panel" aria-labelledby="usage-title">
            <h2 id="usage-title">Recetas usadas</h2>
            <p className="muted">Plan plus: hasta {PLUS_LIMIT} recetas manuales. Las generadas con IA no cuentan.</p>

            <div className="barbell" role="img" aria-label={`${used} de ${PLUS_LIMIT} recetas usadas`}>
                {slots.map((isUsed, index) => (
                    <span key={index} className={isUsed ? 'slot slot-used' : 'slot slot-free'}></span>
                ))}
            </div>

            <p className="usage-count">{used} <small>de {PLUS_LIMIT} recetas</small></p>
            <p className="muted">Usaste el {percentage}% de tu límite.</p>
        </section>
    )
}

export default UsageReport
