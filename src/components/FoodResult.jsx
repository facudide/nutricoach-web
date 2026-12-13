import { useState } from 'react'

// Un resultado del buscador. Los macros vienen POR 100 g: onAdd recibe el alimento y los gramos elegidos
const FoodResult = ({ food, onAdd }) => {

    const [grams, setGrams] = useState('')

    const { calories, protein, carbs, fat } = food.macrosPer100g
    const gramsNumber = Number(grams)

    const handleAdd = () => {
        onAdd(food, gramsNumber)
        setGrams('')
    }

    return (
        <li className="food-result">
            <div>
                <p>{food.name}</p>
                <p className="hint">
                    Por 100 g: {calories.toLocaleString('es-UY')} kcal, {protein.toLocaleString('es-UY')} g proteínas,
                    {' '}{carbs.toLocaleString('es-UY')} g carbohidratos, {fat.toLocaleString('es-UY')} g grasas
                </p>
            </div>
            <div>
                <label className="visually-hidden" htmlFor={`qty-${food.fdcId}`}>Gramos</label>
                <input
                    className="input input-qty"
                    id={`qty-${food.fdcId}`}
                    type="number"
                    placeholder="g"
                    value={grams}
                    onChange={(event) => setGrams(event.target.value)}
                />
            </div>
            <button className="btn btn-outline btn-sm" type="button" disabled={!(gramsNumber > 0)} onClick={handleAdd}>
                Agregar
            </button>
        </li>
    )
}

export default FoodResult
