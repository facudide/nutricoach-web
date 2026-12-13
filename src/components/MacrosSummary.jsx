// Los cuatro macros de una receta, cada uno con su color fijo (c-kcal, c-protein...)
const MacrosSummary = ({ macros, twoColumns = false }) => {
    return (
        <div className={twoColumns ? 'macros macros-2' : 'macros'}>
            <div className="macro c-kcal"><b>{Math.round(macros.calories)}</b>kcal</div>
            <div className="macro c-protein"><b>{Math.round(macros.protein)} g</b>proteínas</div>
            <div className="macro c-carbs"><b>{Math.round(macros.carbs)} g</b>carbohidratos</div>
            <div className="macro c-fat"><b>{Math.round(macros.fat)} g</b>grasas</div>
        </div>
    )
}

export default MacrosSummary
