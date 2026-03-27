import {configureStore} from "@reduxjs/toolkit";
import conterReducer from "../feature/counterSlice"

export const store = configureStore({
    reducer:{
        counter: conterReducer
    }
})