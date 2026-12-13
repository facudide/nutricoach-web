
export const muscleGroups = [
    { value: 'arms', label: 'Brazos' },
    { value: 'chest', label: 'Pecho' },
    { value: 'shoulders', label: 'Hombros' },
    { value: 'back', label: 'Espalda' },
    { value: 'core', label: 'Core' },
    { value: 'upper legs', label: 'Piernas (parte alta)' },
    { value: 'lower legs', label: 'Piernas (parte baja)' },
]

export const getMuscleGroupLabel = (value) => {
    const group = muscleGroups.find((item) => item.value === value)
    return group ? group.label : value
}
