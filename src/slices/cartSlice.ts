import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "./productsSlice";

interface CartItem extends Product {
  quantity: number;
}

interface CartState{
    items:CartItem[];
}

const initialState:CartState={
    items:[]
};

const cartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        addToCart:(state,action:PayloadAction<Product>)=>{
            const existing=state.items.find((i)=>i.id===action.payload.id)
            if(existing){
                existing.quantity+=1;
            }else{
                state.items.push({ ...action.payload, quantity: 1 });
            }
        },
        removeFromCart:(state,action:PayloadAction<number>)=>{
            state.items = state.items.filter((i) => i.id !== action.payload);
        },
        clearCart:(state) => {
        state.items = [];
        },
        increaseQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find((i) => i.id === action.payload);
            if (item) {
                item.quantity += 1;
            }
        },
         decreaseQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find((i) => i.id === action.payload);
            if (item) {
                if (item.quantity > 1) {
                item.quantity -= 1;
                } else {
                state.items = state.items.filter((i) => i.id !== action.payload);
                }
            }
        },
    },
})

export const { addToCart, removeFromCart, clearCart,decreaseQuantity,increaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;