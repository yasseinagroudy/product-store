import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products").then(r => r.json()).then(setProducts);
    fetch("https://fakestoreapi.com/products/categories").then(r => r.json()).then(setCategories);
  }, []);

  const filtered = category === "all" ? products : products.filter(p => p.category === category);

  return (
    <div className="container my-4">
      <h2>Dol el Products</h2>
      <div className="mb-3">
        <select className="form-select w-auto" onChange={e => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="row row-cols-1 row-cols-md-4 g-4">
        {filtered.map(p => <div className="col" key={p.id}><ProductCard product={p} /></div>)}
      </div>
    </div>
  );
}
export default Products;