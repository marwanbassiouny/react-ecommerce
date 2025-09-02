import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchCategories = createAsyncThunk<Category[]>(
  "categories/fetch",
  async () => {
    const res = await axios.get<Category[]>(
      "https://dummyjson.com/products/categories"
    );
    console.log("Fetched categories:", res.data);
    return res.data;
  }
);

export interface Category {
  slug: string;
  name: string;
  url: string;
}


interface CategoriesState {
  categories: Category[];
  status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState: CategoriesState = {
  categories: [],
  status: "idle",
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
        
      })
      .addCase(
        fetchCategories.fulfilled,
        (state, action: PayloadAction<Category[]>) => {
            console.log(action.payload)
          state.status = "succeeded";
          state.categories = action.payload;
          
        }
      )
      .addCase(fetchCategories.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default categoriesSlice.reducer;
