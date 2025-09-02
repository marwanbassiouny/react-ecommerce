import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "./productsSlice";

interface FavProducts {
    items:Product[];
}

const initialState:FavProducts={
    items:[]
}

const favoriteslice =createSlice({
    name:"favorites",
    initialState,
    reducers:{
        addToFavorites:(state,action)=>{
        const exists=state.items.find((i)=>i.id===action.payload.id)
        if(!exists){
            state.items.push(action.payload)
        }
        },
        removeFromFavorites: (state, action) => {
            state.items = state.items.filter((i) => i.id !== action.payload);
        },
        clearFavorites: (state) => {
            state.items = [];
        },
    }
})
export const { addToFavorites, removeFromFavorites, clearFavorites } =
  favoriteslice.actions;

export default favoriteslice.reducer;