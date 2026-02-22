
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h2 className="container">Loading...</h2>;

  return (
    <div className="container">
      <div className="details-container">
        <img src={product.thumbnail} alt={product.title} />

        <div className="details-info">
          <h2>{product.title}</h2>
          <h3>${product.price}</h3>
          <p><strong>Stock:</strong> {product.stock}</p>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
