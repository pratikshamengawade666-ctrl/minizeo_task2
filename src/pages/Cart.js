import { useContext } from "react";
import { CartContext } from "../context/CartContext";


function Cart() {
  const { cart, addToCart } = useContext(CartContext);

  const decreaseQuantity = (product) => {
    if (product.quantity === 1) return;

    product.quantity -= 1;
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <h2 className="container">Your cart is empty</h2>;
  }

  return (
    <div className="container">
      <h2>My Cart</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} width="100" />

          <div>
            <h4>{item.title}</h4>
            <p>${item.price}</p>

            <button
              className="btn btn-primary"
              onClick={() => decreaseQuantity(item)}
            >
              -
            </button>

            <span style={{ margin: "0 10px" }}>
              {item.quantity}
            </span>

            <button
              className="btn btn-secondary"
              onClick={() => addToCart(item)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h3 style={{ marginTop: "20px" }}>
        Total: ${totalPrice}
      </h3>
    </div>
  );
}

export default Cart;