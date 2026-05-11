import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div>
      <div className="hero">
        <h1>Welcome to Think&Shop</h1>
        <p>All the Products you can THINK of you can SHOP here</p>
        <Link to="/products" className="btn btn-light btn-lg">Shop Now</Link>
      </div>
      <div className="container my-5 text-center">
        <h2>Why Shop With Us?</h2>
        <div className="row mt-4">
          {["Free Shipping", "Easy Returns", "Secure Payment"].map((f, i) => (
            <div className="col-md-4" key={i}>
              <div className="p-4 border rounded shadow-sm"><h5>{f}</h5></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Home;