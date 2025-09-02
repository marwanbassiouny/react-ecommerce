import { useAppSelector, useAppDispatch } from "../hooks";
import { removeFromCart, clearCart,decreaseQuantity,increaseQuantity } from "../slices/cartSlice";

function CartPage() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (cartItems.length === 0) return <p>Your cart is empty</p>;
  return (
    <div className="d-flex flex-column container my-4">
      <h2>Your Cart</h2>
        {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
            {/* <img src={item.image} alt={item.title} /> */}
            <h4>{item.title}</h4>
            <p style={{margin:0}}>${item.price}</p>
            <button className="btn btn-primary" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
            <p style={{margin:0}}>{item.quantity}</p>
            <button className="btn btn-primary" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
            <button className="btn btn-primary" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
        </div>
        ))}
        <div className="d-flex align-items-center justify-content-end shadow-sm">
           <div className="cart-total">Total: ${total.toFixed(2)}</div>
           <button type="button" onClick={() => dispatch(clearCart())} className="m-3 btn btn-primary">Clear Cart</button>
        </div>
    </div>
  );
}

export default CartPage;
