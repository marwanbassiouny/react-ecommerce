import { Product } from "../slices/productsSlice";
import { useAppDispatch } from "../hooks";
import { addToCart } from "../slices/cartSlice";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({product}:ProductCardProps) {
    const dispatch = useAppDispatch();

  return (
 <div className="col-md-3 mb-3">
      <div className="card h-100 shadow-sm">
        <img src={product.thumbnail} alt={product.title} className="card-img-top" style={{ height: "180px", objectFit: "cover" }} />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title">{product.title}</h6>
          <p className="card-text text-muted">${product.price}</p>
          <button className="btn btn-primary mt-auto" onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
