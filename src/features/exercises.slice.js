import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalPages: 1,
    currentPage: 1,
}

const exercisesSlice = createSlice({
    name: 'exercises',
    initialState,
    reducers: {
        // payload: response.data.data de GET /exercises (doble envoltura, G5) -> { exercises, totalPages, currentPage }
        setExercises: (state, action) => {
            state.items = action.payload.exercises;
            state.totalPages = action.payload.totalPages;
            state.currentPage = action.payload.currentPage;
        },

        updateExercise: (state, action) => {
            const index = state.items.findIndex((exercise) => exercise._id === action.payload._id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },

        removeExercise: (state, action) => {
            state.items = state.items.filter((exercise) => exercise._id !== action.payload);
        },
    }
})

export const { setExercises, updateExercise, removeExercise } = exercisesSlice.actions;
export default exercisesSlice.reducer;
