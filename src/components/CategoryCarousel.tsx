import Slider from "react-slick";
import { Category } from "../slices/categoriesSlice";
import { Link } from "react-router-dom";
import CategoryCard from "./CategoryCard";

interface Props {
  categories: Category[];
}

const CategoryCarousel = ({ categories }: Props) => {
  const settings = {
    dots: false,
    autoplay:true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,   
    slidesToScroll: 1, 
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, slidesToScroll: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <Slider {...settings}>
      {categories.map((cat) => (
         <div className="col-lg-4 col-md-6 mb-3 p-2">
            <div className="card shadow-sm h-100 text-center">
            <div className="card-body">
                <h5 className="card-title">{cat.name}</h5>
                <Link to={`/category/${cat.slug}`} className="btn btn-primary">
                View Category
                </Link>
            </div>
            </div>
        </div>
      ))}
    </Slider>
  );
};

export default CategoryCarousel;
