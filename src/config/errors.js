// El back responde los errores con 4 formas distintas:
//   { message }                    -> login, rate limit
//   { error: "texto" }             -> errorMiddleware
//   { message, error: [detalles] } -> validacion con Joi
//   { mensaje }                    -> ruta inexistente (404)
// Los componentes usan esta funcion en vez de leer error.response.data directamente
export const getErrorMessage = (error) => {

    // Sin response: el servidor no contesto (o la red fallo)
    if (!error.response) {
        return 'No se pudo conectar con el servidor'
    }

    const data = error.response.data

    if (Array.isArray(data?.error) && data.error.length > 0) {
        return data.error.map((detail) => detail.message).join(' ')
    }

    if (typeof data?.error === 'string') {
        return data.error
    }

    if (data?.message) {
        return data.message
    }

    if (data?.mensaje) {
        return data.mensaje
    }

    return 'Ocurrió un error inesperado'
}
