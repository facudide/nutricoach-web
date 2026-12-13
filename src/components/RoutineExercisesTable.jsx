// Ejercicios que lleva la rutina que se esta armando (aun no se guardo): Quitar solo saca del borrador
const RoutineExercisesTable = ({ items, onRemove }) => {

    if (items.length === 0) {
        return <p className="muted">Todavía no agregaste ejercicios.</p>
    }

    return (
        <div className="table-wrap">
            <table>
                <caption className="visually-hidden">Ejercicios de la rutina</caption>
                <thead>
                    <tr>
                        <th scope="col"><span className="visually-hidden">Imagen</span></th>
                        <th scope="col">Ejercicio</th>
                        <th scope="col" className="num">Series</th>
                        <th scope="col" className="num">Reps</th>
                        <th scope="col"><span className="visually-hidden">Acciones</span></th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.exercise._id}>
                            <td>
                                {/* imageUrl puede faltar (G3): sin imagen queda el cuadro vacio, igual que en RoutineExerciseRow */}
                                <div className="thumb thumb-sm" role="img" aria-label="Imagen del ejercicio">
                                    {item.exercise.imageUrl && <img src={item.exercise.imageUrl} alt="" />}
                                </div>
                            </td>
                            <td>{item.exercise.name}</td>
                            <td className="num">{item.sets}</td>
                            <td className="num">{item.reps}</td>
                            <td>
                                <button className="btn btn-outline btn-sm" type="button" onClick={() => onRemove(item.exercise._id)}>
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

export default RoutineExercisesTable
