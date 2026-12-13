import Joi from "joi";
import { muscleGroups } from '../config/muscleGroups';

// Mismas reglas que el schema de POST /routines del backend para name, musclegroup y client.
// G7: en rutinas la clave es "musclegroup" con g minúscula. Los ejercicios (exercises) se arman
// aparte en la page y se mandan junto con estos datos, por eso no están en este schema.
export const routineSchema = Joi.object({
    name: Joi.string().trim().min(3).max(50).required().messages({
        'string.empty': 'El nombre de la rutina es obligatorio.',
        'string.min': 'El nombre de la rutina debe tener al menos {#limit} caracteres.',
        'string.max': 'El nombre de la rutina no puede tener más de {#limit} caracteres.',
        'any.required': 'El nombre de la rutina es obligatorio.'
    }),
    musclegroup: Joi.string().valid(...muscleGroups.map((group) => group.value)).required().messages({
        'any.only': 'Elegí un grupo muscular de la lista.',
        'string.empty': 'El grupo muscular es obligatorio.',
        'any.required': 'El grupo muscular es obligatorio.'
    }),
    // El cliente es un id de Mongo: 24 caracteres hexadecimales
    client: Joi.string().hex().length(24).required().messages({
        'string.empty': 'Elegí un cliente.',
        'string.hex': 'El cliente no es válido.',
        'string.length': 'El cliente no es válido.',
        'any.required': 'Elegí un cliente.'
    })
});

// label: "Las series" / "Las repeticiones" (las dos son femenino plural)
const positiveInteger = (label) => Joi.number().integer().min(1).required().messages({
    'number.base': `${label} deben ser un número.`,
    'number.integer': `${label} deben ser un número entero.`,
    'number.min': `${label} deben ser al menos {#limit}.`,
    'any.required': `${label} son obligatorias.`
});

// Un ejercicio dentro de una rutina: cuál es y cuántas series y repeticiones lleva.
// Mismas reglas que el body de POST /routines/:id/exercise del backend (exercise es un
// id de Mongo de 24 hex; sets y reps, enteros >= 1). Lo usan AddExerciseForm y ExercisePicker.
export const routineExerciseSchema = Joi.object({
    exercise: Joi.string().hex().length(24).required().messages({
        'string.empty': 'Elegí un ejercicio.',
        'string.hex': 'El ejercicio no es válido.',
        'string.length': 'El ejercicio no es válido.',
        'any.required': 'Elegí un ejercicio.'
    }),
    sets: positiveInteger('Las series'),
    reps: positiveInteger('Las repeticiones')
});
