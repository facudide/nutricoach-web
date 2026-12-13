// Alimentos ya agregados a la receta que se esta armando (los macros ya estan calculados segun los gramos)
const RecipeFoodsTable = ({ foods, onRemove }) => {

    if (foods.length === 0) {
        return <p className="muted">Todavía no agregaste alimentos.</p>
    }

    return (
        <div className="table-wrap">
            <table>
                <caption className="visually-hidden">Alimentos de la receta</caption>
                <thead>
                    <tr>
                        <th scope="col">Alimento</th>
                        <th scope="col" className="num">Gramos</th>
                        <th scope="col" className="num">kcal</th>
                        <th scope="col" className="num">Prot.</th>
                        <th scope="col" className="num">Carbos</th>
                        <th scope="col" className="num">Grasas</th>
                        <th scope="col"><span className="visually-hidden">Acciones</span></th>
                    </tr>
                </thead>
                <tbody>
                    {foods.map((food) => (
                        <tr key={food.fdcId}>
                            <td>{food.name}</td>
                            <td className="num">{food.quantity}</td>
                            <td className="num">{food.calories.toLocaleString('es-UY')}</td>
                            <td className="num">{food.protein.toLocaleString('es-UY')}</td>
                            <td className="num">{food.carbs.toLocaleString('es-UY')}</td>
                            <td className="num">{food.fat.toLocaleString('es-UY')}</td>
                            <td>
                                <button className="btn btn-outline btn-sm" type="button" onClick={() => onRemove(food.fdcId)}>
                                    Quitar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default RecipeFoodsTable
