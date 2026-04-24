import { createSlice } from "@reduxjs/toolkit";

const multiplyBy5=createSlice({
    name:"multiply",
    initialState:{value:10},
    reducers:{
        multiply:(state)=>{
            state.value*=5;
        }
    }
})

export const {multiply} =multiplyBy5.actions;
export default multiplyBy5.reducer;