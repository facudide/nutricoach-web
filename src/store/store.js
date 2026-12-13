import {configureStore} from "@reduxjs/toolkit"
import authReducer from "../features/auth.slice"
import categoriesReducer from "../features/categories.slice"
import recipesReducer from "../features/recipes.slice"
import clientsReducer from "../features/clients.slice"
import routinesReducer from "../features/routines.slice"
import exercisesReducer from "../features/exercises.slice"

export const store = configureStore({
    reducer:{
        auth:authReducer,
        categories:categoriesReducer,
        recipes:recipesReducer,
        clients:clientsReducer,
        routines:routinesReducer,
        exercises:exercisesReducer
    }
})
