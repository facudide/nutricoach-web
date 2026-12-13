import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalPages: 1,
    currentPage: 1,
}

const routinesSlice = createSlice({
    name: 'routines',
    initialState,
    reducers: {
        // payload: lo que devuelve GET /routines -> { routines, totalPages, currentPage }
        setRoutines: (state, action) => {
            state.items = action.payload.routines;
            state.totalPages = action.payload.totalPages;
            state.currentPage = action.payload.currentPage;
        },

        removeRoutine: (state, action) => {
            state.items = state.items.filter((routine) => routine._id !== action.payload);
        },
    }
})

export const { setRoutines, removeRoutine } = routinesSlice.actions;
export default routinesSlice.reducer;
