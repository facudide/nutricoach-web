import Joi from "joi";

// La categoría es un id de Mongo: 24 caracteres hexadecimales (igual que el back)
const categoryRule = Joi.string().hex().length(24).required().messages({
    'string.empty': 'La categoría es obligatoria.',
    'string.hex': 'La categoría debe ser un ID válido.',
    'string.length': 'La categoría debe ser un ID válido.',
    'any.required': 'La categoría es obligatoria.'
});

// Mismas reglas que createRecipeSchema del backend para name y category.
// Sirve para crear una receta y para editarla en linea. Los alimentos se validan aparte (minimo uno)
export const recipeSchema = Joi.object({
    name: Joi.string().trim().min(3).max(50).required().messages({
        'string.empty': 'El nombre de la receta es obligatorio.',
        'string.min': 'El nombre de la receta debe tener al menos {#limit} caracteres.',
        'string.max': 'El nombre de la receta no puede tener más de {#limit} caracteres.',
        'any.required': 'El nombre de la receta es obligatorio.'
    }),
    category: categoryRule
});

// Mismas reglas que createAiRecipeSchema del backend
export const aiRecipeSchema = Joi.object({
    categoryId: categoryRule,
    objective: Joi.string().trim().min(3).max(300).required().messages({
        'string.empty': 'El objetivo no puede estar vacío.',
        'string.min': 'El objetivo debe tener al menos {#limit} caracteres.',
        'string.max': 'El objetivo no puede tener más de {#limit} caracteres.',
        'any.required': 'El objetivo es obligatorio.'
    })
});
