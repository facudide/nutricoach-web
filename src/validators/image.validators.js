import Joi from "joi";

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // mismo limite que multer en el back (G11: si no, responde 500)

// Regla para un input file. register('image') entrega un FileList: el archivo es files[0].
// El archivo se valida dentro del schema para que funcione con isValid.
// isRequired: true en la foto de perfil, false en el alta/edicion de ejercicio
export const imageRule = (isRequired) => {
    const rule = Joi.any().custom((files, helpers) => {
        if (!files || files.length === 0) {
            return isRequired ? helpers.error('file.required') : files;
        }
        const file = files[0];
        if (!file.type.startsWith('image/')) return helpers.error('file.type');
        if (file.size > MAX_IMAGE_SIZE) return helpers.error('file.size');
        return files;
    }).messages({
        'any.required': 'Elegí una imagen.',
        'file.required': 'Elegí una imagen.',
        'file.type': 'El archivo tiene que ser una imagen.',
        'file.size': 'La imagen no puede pesar más de 2 MB.'
    });

    return isRequired ? rule.required() : rule;
};
