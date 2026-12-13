import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import { toast } from 'react-toastify'
import { api } from '../config/api.config'
import { getErrorMessage } from '../config/errors'
import { setUser } from '../features/auth.slice'
import { profilePictureSchema } from '../validators/users.validators'
import Avatar from './Avatar'
import FormField from './FormField'
import ErrorAlert from './ErrorAlert'

// PATCH /users/profilePicture como multipart (campo "image")
const ProfilePhoto = ({ user }) => {

    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({
        resolver: joiResolver(profilePictureSchema),
        mode: 'onChange',
    })

    const processForm = (data) => {
        setLoading(true)
        setServerError('')

        const formData = new FormData()
        formData.append('image', data.image[0]) // el back espera el campo "image"

        // Sin Content-Type: axios arma el boundary solo.
        // G4: no se usa la respuesta del PATCH ({ message, url }); se pide GET /users/me para actualizar el store.
        api.patch('/users/profilePicture', formData)
            .then(() => api.get('/users/me'))
            .then((response) => {
                dispatch(setUser(response.data.user))
                toast.success('Foto actualizada')
                reset() // vacía el input file
            })
            .catch((error) => {
                // el back limita a 15 subidas cada 10 minutos
                setServerError(getErrorMessage(error))
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <section className="panel" aria-labelledby="ph-title">
            <h2 id="ph-title">Foto de perfil</h2>
            <p className="muted">Imagen, hasta 2 MB.</p>
            <form noValidate onSubmit={handleSubmit(processForm)}>
                <ErrorAlert message={serverError} />
                <div className="photo-row">
                    {/* G3: la foto del usuario es imageURL (con URL mayúscula). Sin foto, iniciales */}
                    {user.imageURL ? (
                        <div className="thumb thumb-lg">
                            <img src={user.imageURL} alt={`Foto de ${user.name} ${user.surname}`} />
                        </div>
                    ) : (
                        <Avatar name={user.name} surname={user.surname} large />
                    )}
                    <FormField id="p-image" label="Elegir una foto nueva" type="file"
                        registration={register('image')} error={errors.image?.message} />
                    <button className="btn" type="submit" disabled={!isValid || loading}>
                        {loading ? 'Subiendo...' : 'Cambiar foto'}
                    </button>
                </div>
            </form>
        </section>
    )
}

export default ProfilePhoto
