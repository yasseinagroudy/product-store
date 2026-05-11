import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`).then(r => r.json()).then(setProduct);
  }, [id]);

  if (!product) return <div className="container my-5">Loading...</div>;

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-4">
          <img src={product.image} alt={product.title} className="img-fluid p-4" style={{maxHeight:"400px", objectFit:"contain"}} />
        </div>
        <div className="col-md-8">
          <h2>{product.title}</h2>
          <p className="text-muted">{product.category}</p>
          <p>{product.description}</p>
          <h4 className="text-success">${product.price}</h4>
          <button className="btn btn-dark mt-3" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
export default ProductDetail;