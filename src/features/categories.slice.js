import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
}

const categoriesSlice = createSlice({
    name: 'categories',
    initialState,
    reducers: {

        setCategories: (state, action) => {
            state.items = action.payload;
        },

        addCategory: (state, action) => {
            state.items.push(action.payload);
        },
        updateCategory: (state, action) => {
            //esto va buscando la posicion de la cat. con el id que llega; si no esta devuelve -1
            // para "pisar" la categoria vieja
            const index = state.items.findIndex((category) => category._id === action.payload._id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },
        removeCategory: (state, action) => {
            state.items = state.items.filter((category) => category._id !== action.payload);
        },
    }
})

export const { setCategories, addCategory, updateCategory, removeCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
