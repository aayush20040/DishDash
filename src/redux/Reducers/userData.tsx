import { createSlice } from '@reduxjs/toolkit';
import { strings } from '../../constants/variables';
import Prefrences from '../../screens/auth/Levelsprefallerg/Prefrences';
import { act } from 'react';
export const userDataSlice = createSlice({
    name: 'userData',
    initialState: {
        auth: false,
        token: '',
        user:{},
        Allergens:[],
        Prefrences:[],
        appLanguage:strings.english,
        image:'',
    },
    reducers: {
        setAuth: (state, action) => {
            state.auth = action.payload;
        },
        setUser: (state, action) => {
            state.user = action.payload;
        },
        setToken: (state, action) => {
            state.token = action.payload;
        },
        SetAppLanguage: (state, action) => {
            state.appLanguage = action.payload;
        },
        setAllergens:(state,action)=>{
            state.Allergens=action.payload;
        },
        setPrefrences:(state,action)=>{
            state.Prefrences=action.payload;
        },
         setImage:(state,action)=>{
            state.image=action.payload;
        }


    },
});
export const {
    setAuth,
    setUser,
    setToken,
    SetAppLanguage,
    setAllergens,
    setPrefrences,
    setImage,

} = userDataSlice.actions;

export default userDataSlice.reducer;
