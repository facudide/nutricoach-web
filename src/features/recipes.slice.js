import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalPages: 1,
    currentPage: 1,
    // Cantidad de recetas manuales del cliente (cuenta para el limite del plan plus)
    manualCount: 0,
}

const recipesSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {
        // payload: lo que devuelve GET /recipes -> { recipes, totalPages, currentPage }
        setRecipes: (state, action) => {
            state.items = action.payload.recipes;
            state.totalPages = action.payload.totalPages;
            state.currentPage = action.payload.currentPage;
        },
        
        // payload: numero. Va aparte de setRecipes porque se pide con limit=1 y no trae la lista completa
        setManualCount: (state, action) => {
            state.manualCount = action.payload;
        },

        updateRecipe: (state, action) => {
            const index = state.items.findIndex((recipe) => recipe._id === action.payload._id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },

        removeRecipe: (state, action) => {
            state.items = state.items.filter((recipe) => recipe._id !== action.payload);
        },
    }
})

export const { setRecipes, setManualCount, updateRecipe, removeRecipe } = recipesSlice.actions;
export default recipesSlice.reducer;
