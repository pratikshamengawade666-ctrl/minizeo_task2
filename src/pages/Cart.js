import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, addToCart, decreaseQuantity } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <h2 className="container">Your cart is empty</h2>;
  }

  return (
  <div className="cart-container">
    <h2 style={{ marginBottom: "30px" }}>My Cart</h2>

    {cart.map(item => (
      <div className="cart-item" key={item.id}>
        <div className="cart-left">
          <img src={item.thumbnail} alt={item.title} />

          <div>
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
        </div>

        <div className="quantity-box">
          <button onClick={() => decreaseQuantity(item)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => addToCart(item)}>+</button>
        </div>
      </div>
    ))}

    <div className="cart-total">
      <h3>Total: ${totalPrice.toFixed(2)}</h3>
    </div>
  </div>
);
}

export default Cart;