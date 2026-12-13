import Joi from "joi";

// Mismas reglas que createCategorySchema del backend (3 a 30 caracteres).
// Sirve para crear y para editar el nombre de una categoria
export const categorySchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required().messages({
        'string.empty': 'El nombre de la categoría es obligatorio.',
        'string.min': 'El nombre de la categoría debe tener al menos {#limit} caracteres.',
        'string.max': 'El nombre de la categoría no puede tener más de {#limit} caracteres.',
        'any.required': 'El nombre de la categoría es obligatorio.'
    })
});
