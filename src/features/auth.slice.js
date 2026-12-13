import { createSlice } from "@reduxjs/toolkit";

// Al recargar la pagina el token sigue en localStorage; el usuario se vuelve a pedir con GET /users/me
const savedToken = localStorage.getItem('token')

const initialState = {
    isAuthenticated: savedToken !== null,
    token: savedToken,
    user: null,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // payload: lo que devuelve la API en login/register -> { message, token, id, role, user }
        // register tambien despacha esta accion (auto-login)
        login: (state, action) => {
            const { token, user } = action.payload;
            state.isAuthenticated = true;
            state.token = token;
            state.user = user;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.token = null;
            state.user = null;
        },
       
        setUser: (state, action) => {
            state.user = action.payload;
        }
    }
})

export const { login, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
