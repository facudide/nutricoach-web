import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { aiRecipeSchema } from '../validators/recipes.validators'
import ErrorAlert from './ErrorAlert'
import SelectField from './SelectField'

// POST /recipes/createWithAi con { categoryId, objective }. El back permite 5 por hora.
// Las recetas con IA no cuentan para el limite de 4 del plan plus
const AiRecipeForm = ({ categoryOptions }) => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(aiRecipeSchema),
        mode: 'onChange',
        defaultValues: { categoryId: '', objective: '' }
    })

    const processForm = (data) => {
        setLoading(true)
        setServerError('')

        api.post('/recipes/createWithAi', data)
            .then(() => {
                toast.success('Receta generada con IA')
                navigate('/recipes')
            })
            .catch((error) => {
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <section className="panel" aria-labelledby="ai-title">
            <h2 id="ai-title">Generar con IA</h2>
            <p className="muted">Describí qué querés (ej.: cena alta en proteína). Máximo 5 por hora.</p>
            <ErrorAlert message={serverError} />
            <form noValidate onSubmit={handleSubmit(processForm)}>
                <div className="field">
                    <label htmlFor="ai-objective">Objetivo</label>
                    <textarea
                        className={`textarea${errors.objective ? ' is-invalid' : ''}`}
                        id="ai-objective"
                        placeholder="Ej: cena alta en proteínas y sin gluten"
                        {...register('objective')}
                    ></textarea>
                    <span className="hint">Entre 3 y 300 caracteres.</span>
                    {errors.objective && <span className="field-error">{errors.objective.message}</span>}
                </div>
                <SelectField
                    id="ai-category"
                    label="Categoría"
                    options={categoryOptions}
                    placeholder="Elegí una categoría"
                    registration={register('categoryId')}
                    error={errors.categoryId?.message}
                />
                <button className="btn btn-outline btn-block" type="submit" disabled={!isValid || loading}>
                    {loading ? 'Generando receta...' : 'Generar receta'}
                </button>
            </form>
        </section>
    )
}

export default AiRecipeForm
