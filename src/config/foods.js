const roundOneDecimal = (value) => Math.round(value * 10) / 10

// El back da los macros por 100 g: se multiplican por gramos / 100.
// Devuelve el alimento con la forma que espera la receta (lo usan NewRecipe y RecipeDetails)
export const buildFoodItem = (food, grams) => {
    const ratio = grams / 100
    return {
        fdcId: food.fdcId,
        name: food.name,
        quantity: grams,
        calories: roundOneDecimal(food.macrosPer100g.calories * ratio),
        protein: roundOneDecimal(food.macrosPer100g.protein * ratio),
        carbs: roundOneDecimal(food.macrosPer100g.carbs * ratio),
        fat: roundOneDecimal(food.macrosPer100g.fat * ratio),
    }
}
