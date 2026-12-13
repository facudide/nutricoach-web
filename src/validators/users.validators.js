import Joi from "joi";
import { imageRule } from "./image.validators";

// Mismas reglas que el schema de POST /users/createUser del backend.
// Ojo: los límites son distintos a los del registro (name y surname 3-25, username 3-20).
export const createUserSchema = Joi.object({
    name: Joi.string().trim().min(3).max(25).required().messages({
        'string.empty': 'El nombre es obligatorio.',
        'string.min': 'El nombre debe tener al menos {#limit} caracteres.',
        'string.max': 'El nombre no puede tener más de {#limit} caracteres.',
        'any.required': 'El nombre es obligatorio.'
    }),
    surname: Joi.string().trim().min(3).max(25).required().messages({
        'string.empty': 'El apellido es obligatorio.',
        'string.min': 'El apellido debe tener al menos {#limit} caracteres.',
        'string.max': 'El apellido no puede tener más de {#limit} caracteres.',
        'any.required': 'El apellido es obligatorio.'
    }),
    username: Joi.string().trim().min(3).max(20).required().messages({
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
    // G9: el back rechaza keys desconocidas. strip() valida el campo pero lo saca del resultado,
    // así repeatPassword nunca llega en el body del POST.
    repeatPassword: Joi.string().valid(Joi.ref('password')).required().strip().messages({
        'any.only': 'Las contraseñas no coinciden.',
        'string.empty': 'Repetí la contraseña.',
        'any.required': 'Repetí la contraseña.'
    }),
    role: Joi.string().valid('trainer', 'client', 'admin').required().messages({
        'any.only': 'El rol tiene que ser entrenador, cliente o administrador.',
        'string.empty': 'El rol es obligatorio.',
        'any.required': 'El rol es obligatorio.'
    }),
    // plan solo existe para clientes. En otro rol se descarta con strip(): react-hook-form
    // conserva el valor de un campo que ya no se muestra y el back lo rechazaría (G9).
    plan: Joi.when('role', {
        is: 'client',
        then: Joi.string().valid('plus', 'premium').required().messages({
            'any.only': 'El plan tiene que ser plus o premium.',
            'string.empty': 'El plan es obligatorio.',
            'any.required': 'El plan es obligatorio.'
        }),
        otherwise: Joi.any().strip()
    }),
    // price es obligatorio para trainer y está prohibido en los demás roles (se descarta igual que plan)
    price: Joi.when('role', {
        is: 'trainer',
        then: Joi.number().min(0).required().messages({
            'number.base': 'El precio debe ser un número.',
            'number.min': 'El precio no puede ser negativo.',
            'any.required': 'El precio es obligatorio.'
        }),
        otherwise: Joi.any().strip()
    })
});

// Schemas del perfil del entrenador. Las reglas vienen de docs/api-contract.md.

// PATCH /users/changePricing: { newPrice } número >= 0
export const changePricingSchema = Joi.object({
    newPrice: Joi.number().min(0).required().messages({
        'number.base': 'El precio debe ser un número.',
        'number.min': 'El precio no puede ser negativo.',
        'any.required': 'El precio es obligatorio.'
    })
});

// PATCH /users/profilePicture: multipart con el campo "image", obligatoria.
export const profilePictureSchema = Joi.object({
    image: imageRule(true)
});
