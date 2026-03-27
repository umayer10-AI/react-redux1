import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name: "counter",
    initialState: {
        value: 0
    },
    reducers: {
        increment: (v) => {
            v.value += 1
        },
        deccrement: (v) => {
            v.value -= 1
        },
        Plus100: (v) => {
            v.value += 100
        },
        Minus100: (v) => {
            v.value -= 100
        },
        choice: (v,action) => {
            v.value += action.payload
        },
    }
})

export const {increment,deccrement,Plus100,Minus100,choice} = counterSlice.actions
export default counterSlice.reducer