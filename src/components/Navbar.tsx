import { Link } from "react-router-dom";
import { useAppSelector } from "../hooks";

function Navbar() {
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
     <nav className="navbar-expand-lg navbar navbar-dark bg-primary px-4 d-flex justify-content-between">
      <Link className="navbar-brand" to="/">My Shop</Link>
      <div className="">
        <Link className="btn btn-dark btn-outline-secondary" style={{color:"white"}} to="/cart">Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}

export default Navbar;
