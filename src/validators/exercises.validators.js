import Joi from "joi";
import { muscleGroups } from "../config/muscleGroups";
import { imageRule } from "./image.validators";

// Mismas reglas que el backend para name (3 a 50) y muscleGroup (el enum de G7).
// Sirve para crear y para editar un ejercicio (en ambos la imagen es opcional)
export const exerciseSchema = Joi.object({
    name: Joi.string().trim().min(3).max(50).required().messages({
        'string.empty': 'El nombre del ejercicio es obligatorio.',
        'string.min': 'El nombre del ejercicio debe tener al menos {#limit} caracteres.',
        'string.max': 'El nombre del ejercicio no puede tener más de {#limit} caracteres.',
        'any.required': 'El nombre del ejercicio es obligatorio.'
    }),
    muscleGroup: Joi.string().valid(...muscleGroups.map((group) => group.value)).required().messages({
        'string.empty': 'Elegí un grupo muscular.',
        'any.only': 'Elegí un grupo muscular.',
        'any.required': 'Elegí un grupo muscular.'
    }),
    image: imageRule(false)
});
