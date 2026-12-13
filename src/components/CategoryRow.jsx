import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { categorySchema } from '../validators/categories.validators'
import { updateCategory, removeCategory } from '../features/categories.slice'

// Una categoria con edicion inline (PATCH /categories/:id) y eliminar (DELETE /categories/:id)
const CategoryRow = ({ category }) => {

    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(false)
    const [rowError, setRowError] = useState('')

    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(categorySchema),
        mode: 'onChange',
        defaultValues: { name: category.name }
    })

    const startEditing = () => {
        setRowError('')
        setIsEditing(true)
    }

    const cancelEditing = () => {
        reset({ name: category.name })
        setRowError('')
        setIsEditing(false)
    }

    const processUpdate = (data) => {
        setLoading(true)
        setRowError('')

        api.patch(`/categories/${category._id}`, data)
            .then((response) => {
                dispatch(updateCategory(response.data.updatedCategory))
                toast.success('Categoría actualizada')
                setIsEditing(false)
            })
            .catch((error) => {
                setRowError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    // El back responde 409 si alguna receta usa la categoria
    const processDelete = () => {
        setLoading(true)
        setRowError('')

        api.delete(`/categories/${category._id}`)
            .then(() => {
                dispatch(removeCategory(category._id))
                toast.success('Categoría eliminada')
            })
            .catch((error) => {
                setRowError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    let middle
    if (isEditing) {
        middle = (
            <div className="field">
                <label className="visually-hidden" htmlFor={`edit-category-${category._id}`}>Nombre de la categoría</label>
                <input
                    className={`input${errors.name ? ' is-invalid' : ''}`}
                    id={`edit-category-${category._id}`}
                    type="text"
                    {...register('name')}
                />
                {errors.name && <span className="field-error">{errors.name.message}</span>}
                {rowError && <span className="field-error" role="alert">{rowError}</span>}
            </div>
        )
    } else if (rowError) {
        middle = <span className="field-error" role="alert">{rowError}</span>
    } else {
        middle = <span></span>
    }

    return (
        <li className="item">
            <span className="chip">{category.name}</span>

            {middle}

            <div className="item-actions">
                {isEditing ? (
                    <>
                        <button
                            className="btn btn-sm"
                            type="button"
                            disabled={!isValid || loading}
                            onClick={handleSubmit(processUpdate)}
                        >
                            Guardar
                        </button>
                        <button className="btn btn-outline btn-sm" type="button" onClick={cancelEditing}>Cancelar</button>
                    </>
                ) : (
                    <>
                        <button className="btn btn-outline btn-sm" type="button" onClick={startEditing}>Editar</button>
                        <button className="btn btn-danger btn-sm" type="button" disabled={loading} onClick={processDelete}>Eliminar</button>
                    </>
                )}
            </div>
        </li>
    )
}

export default CategoryRow
