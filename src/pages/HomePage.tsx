import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchCategories } from "../slices/categoriesSlice";
import CategoryCarousel from "../components/CategoryCarousel";

export default function HomePage() {

  const dispatch=useAppDispatch()
  const {categories,status}=useAppSelector((state)=>state.categories)
  
    useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, status]);

  return (
     <div className="container my-4">
        <div className="jumbotron bg-light p-5 rounded text-center mb-5">
            <h1 className="display-4">Welcome to My Shop!</h1>
            <p className="lead">Find the best products across all categories.</p>
            <a className="btn btn-primary btn-lg" href="category" role="button">
            Shop Now
            </a>
        </div>
           <h2 className="mb-4">Featured Categories</h2>
          {status === "loading" && <p>Loading categories...</p>}
          {status === "succeeded" && <CategoryCarousel categories={categories} />}
          {status === "failed" && <p>Failed to load categories</p>}
      </div>
  )
}
