import { PLUS_LIMIT } from '../config/plans'

// Modal de confirmacion: se muestra encima del Dashboard con renderizado condicional desde el padre.
// El cambio de plan es irreversible (no hay endpoint de baja), por eso se avisa antes de confirmar.
const PremiumModal = ({ loading, onConfirm, onCancel }) => {
    return (
        <div className="modal-backdrop">
            <div className="modal panel" role="dialog" aria-modal="true" aria-labelledby="premium-modal-title">
                <h2 id="premium-modal-title">Pasate a premium</h2>
                <ul className="plan-list">
                    <li>Plus: hasta {PLUS_LIMIT} recetas manuales.</li>
                    <li>Premium: recetas manuales sin límite.</li>
                    <li>Las recetas generadas con IA no cuentan para el límite.</li>
                </ul>
                <p className="modal-warning">Este cambio no se puede deshacer.</p>
                <div className="recipe-actions">
                    <button className="btn" type="button" disabled={loading} onClick={onConfirm}>
                        Sí, pasar a premium
                    </button>
                    <button className="btn btn-outline" type="button" disabled={loading} onClick={onCancel}>
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PremiumModal
