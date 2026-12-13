import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalPages: 1,
    currentPage: 1,
}

const clientsSlice = createSlice({
    name: 'clients',
    initialState,
    reducers: {
        // payload: lo que devuelve GET /users/myClients -> { clients, totalPages, currentPage }
        setClients: (state, action) => {
            state.items = action.payload.clients;
            state.totalPages = action.payload.totalPages;
            state.currentPage = action.payload.currentPage;
        },
    }
})

export const { setClients } = clientsSlice.actions;
export default clientsSlice.reducer;
