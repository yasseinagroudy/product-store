import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="card h-100 shadow-sm">
      <img src={product.image} className="card-img-top p-3" alt={product.title} style={{height:"200px", objectFit:"contain"}} />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{product.title.substring(0,50)}...</h6>
        <p className="text-success fw-bold">${product.price}</p>
        <div className="mt-auto d-flex gap-2">
          <Link to={`/products/${product.id}`} className="btn btn-outline-dark btn-sm">Details</Link>
          <button className="btn btn-dark btn-sm" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
export default ProductCard;