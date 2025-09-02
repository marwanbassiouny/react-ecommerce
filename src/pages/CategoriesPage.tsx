import { useEffect } from "react";
import { useAppSelector,useAppDispatch } from "../hooks";
import { Link } from "react-router-dom";
import { fetchCategories } from "../slices/categoriesSlice";
import CategoryCard from "../components/CategoryCard";

function CategoryPage() {
  const dispatch = useAppDispatch();
  const { categories, status } = useAppSelector((state) => state.categories);


  useEffect(()=>{
    if (status === "idle"){
       dispatch(fetchCategories());
       console.log(categories)
    }
  
  },[dispatch,status])

  return (
    <div className="container my-4">
      <h2 className="mb-4">Categories</h2>
      <div className="row">{categories.map((category) => 
          <CategoryCard 
            key={category.slug} category={category}
          />
        )}
        </div>
    </div>
  );
}

export default CategoryPage;
