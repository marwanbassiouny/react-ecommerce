import { createSlice,createAsyncThunk,PayloadAction  } from "@reduxjs/toolkit";
import axios from "axios";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string; 
}

interface ProductsState{
    products:Product[];
    status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState:ProductsState={
    products: [],
    status: "idle",
}

export const fetchProductsByCategory=createAsyncThunk("products/fetchByCategory",async(category: string)=>{
    const response=await axios.get(`https://dummyjson.com/products/category/${category}`);
    return response.data 
});



const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProductsByCategory.pending, (state) => {
      state.status ="loading";
      state.products = [];
    });
    builder.addCase(fetchProductsByCategory.fulfilled, (state, action) => {
      state.products = action.payload.products;
      state.status ="succeeded";
    });
    builder.addCase(fetchProductsByCategory.rejected, (state) => {
      state.status = "failed";
    });
  },
});

export default productsSlice.reducer;