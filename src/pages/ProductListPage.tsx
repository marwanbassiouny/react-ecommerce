import { useParams } from "react-router-dom";
import { useAppSelector,useAppDispatch } from "../hooks";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { fetchProductsByCategory } from "../slices/productsSlice";

function ProductListPage() {
  const { category } = useParams<{ category: string }>();
  const dispatch = useAppDispatch();
  const { products, status } = useAppSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState("");
    
  useEffect(() => {
    if (category) {
      dispatch(fetchProductsByCategory(category));
    }
  }, [dispatch, category]);

    const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container my-4">
      <h2 className="mb-4">{category}</h2>
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="row">{filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  );
}

export default ProductListPage;
