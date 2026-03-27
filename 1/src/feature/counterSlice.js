import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name: "counter",
    initialState:{
        value: 0
    },
    reducers:{
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1
        },
        plus5: (v) => {
            v.value += 5
        },
        minus5: (v) => {
            v.value -= 5
        },
        choice: (v,n) => {
            v.value += n.payload
        }
    }
})

export const {increment,decrement,plus5,minus5,choice} = counterSlice.actions;
export default counterSlice.reducer