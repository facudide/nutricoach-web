import Joi from "joi";


export const loginSchema = Joi.object({
    username: Joi.string().required().messages({
        'string.empty': 'El usuario es obligatorio',
        'any.required': 'El usuario es obligatorio'
    }),
    password: Joi.string().required().messages({
        'string.empty': 'La contraseña es obligatoria',
        'any.required': 'La contraseña es obligatoria'
    })
});

// Pantalla "Completá tu perfil" (usuarios que entraron con Google): solo se pide la edad
export const completeProfileSchema = Joi.object({
    age: Joi.number().integer().min(0).max(120).required().messages({
        'number.base': 'La edad debe ser un número.',
        'number.integer': 'La edad debe ser un número entero.',
        'number.min': 'La edad no puede ser negativa.',
        'number.max': 'La edad no puede ser mayor a {#limit}.',
        'any.required': 'La edad es obligatoria.'
    })
});

// Mismas reglas que registerSchema del backend + repeatPassword,
// que solo existe en el front y se descarta con strip() para que no viaje en el POST.
export const registerSchema = Joi.object({
    name: Joi.string().trim().min(1).max(50).required().messages({
        'string.empty': 'El nombre es obligatorio.',
        'string.max': 'El nombre no puede tener más de {#limit} caracteres.',
        'any.required': 'El nombre es obligatorio.'
    }),
    surname: Joi.string().trim().min(1).max(50).required().messages({
        'string.empty': 'El apellido es obligatorio.',
        'string.max': 'El apellido no puede tener más de {#limit} caracteres.',
        'any.required': 'El apellido es obligatorio.'
    }),
    username: Joi.string().trim().min(3).max(30).required().messages({
        'string.empty': 'El nombre de usuario es obligatorio.',
        'string.min': 'El nombre de usuario debe tener al menos {#limit} caracteres.',
        'string.max': 'El nombre de usuario no puede tener más de {#limit} caracteres.',
        'any.required': 'El nombre de usuario es obligatorio.'
    }),
    age: Joi.number().integer().min(0).max(120).required().messages({
        'number.base': 'La edad debe ser un número.',
        'number.integer': 'La edad debe ser un número entero.',
        'number.min': 'La edad no puede ser negativa.',
        'number.max': 'La edad no puede ser mayor a {#limit}.',
        'any.required': 'La edad es obligatoria.'
    }),
    // tlds: { allow: false } -> en el navegador no se valida contra la lista de dominios; el back si
    email: Joi.string().email({ tlds: { allow: false } }).required().messages({
        'string.email': 'El correo electrónico debe ser válido.',
        'string.empty': 'El correo electrónico es obligatorio.',
        'any.required': 'El correo electrónico es obligatorio.'
    }),
    password: Joi.string().min(6).pattern(/^(?=.*[a-zA-Z])(?=.*\d)/).max(30).required().messages({
        'string.base': 'La contraseña debe ser un texto.',
        'string.min': 'La contraseña debe tener al menos {#limit} caracteres.',
        'string.max': 'La contraseña no puede tener más de {#limit} caracteres.',
        'string.pattern.base': 'La contraseña debe contener al menos una letra y un número.',
        'string.empty': 'La contraseña es obligatoria.',
        'any.required': 'La contraseña es obligatoria.'
    }),
    repeatPassword: Joi.string().valid(Joi.ref('password')).required().strip().messages({
        'any.only': 'Las contraseñas no coinciden.',
        'string.empty': 'Repetí la contraseña.',
        'any.required': 'Repetí la contraseña.'
    })
});
