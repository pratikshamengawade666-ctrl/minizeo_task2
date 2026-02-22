
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
     <img 
  src={product.thumbnail} 
  alt={product.title} 
/>
      <h4>{product.title}</h4>
      <p>${product.price}</p>

      <button onClick={() => navigate(`/products/${product.id}`)}>
        View Details
      </button>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
