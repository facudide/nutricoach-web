import { useState } from 'react'
import Avatar from './Avatar'

// Un entrenador de la lista. Estado local: si el cliente esta confirmando la contratacion.
// canHire es false cuando el cliente ya tiene entrenador (el back responde 409 si se intenta de nuevo)
const TrainerCard = ({ trainer, canHire, hiring, onHire }) => {

    const [isConfirming, setIsConfirming] = useState(false)

    // El PATCH lo hace la page; la card solo avisa a quien se contrata (el id de trainers es _id, G2)
    const handleHire = () => {
        setIsConfirming(false)
        onHire(trainer._id)
    }

    return (
        <li className="item">
            <Avatar name={trainer.name} surname={trainer.surname} imageURL={trainer.imageURL} />
            <div>
                <h3>{trainer.name} {trainer.surname}</h3>
                <div className="item-meta"><span>{trainer.age} años</span></div>
            </div>
            <div className="item-actions">
                <span className="price">$ {trainer.price.toLocaleString('es-UY')}</span>
                {isConfirming ? (
                    <>
                        <span className="confirm-text">¿Contratar a {trainer.name}?</span>
                        <button className="btn btn-sm" type="button" disabled={hiring} onClick={handleHire}>Sí, contratar</button>
                        <button className="btn btn-outline btn-sm" type="button" onClick={() => setIsConfirming(false)}>Cancelar</button>
                    </>
                ) : (
                    <button className="btn btn-sm" type="button" disabled={!canHire || hiring} onClick={() => setIsConfirming(true)}>Contratar</button>
                )}
            </div>
        </li>
    )
}

export default TrainerCard
