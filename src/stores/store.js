import { configureStore } from '@reduxjs/toolkit';
import  multiplyReducer  from '../provider/mathematicalSlice';
export const store=configureStore({
    reducer:{
        multiplicity:multiplyReducer,
    }
})