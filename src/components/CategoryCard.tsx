import { Link } from "react-router-dom";
import { Category } from "../slices/categoriesSlice";

const CategoryCard = ({category}:{ category: Category }) => (
 <div className="col-lg-4 col-md-6 mb-3">
    <div className="card shadow-sm h-100 text-center">
      <div className="card-body">
        <h5 className="card-title">{category.name}</h5>
        <Link to={`/category/${category.slug}`} className="btn btn-primary">
          View Category
        </Link>
      </div>
    </div>
  </div>
);

export default CategoryCard;
