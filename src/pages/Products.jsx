import { useEffect, useState } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load products");
    }
  };

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h2>Products</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((item) => (
          <div
            key={item.productId}
            style={{
              width: "240px",
              padding: "15px",
              background: "white",
              borderRadius: "8px",
              boxShadow: "0 0 5px rgba(0,0,0,0.2)" }}
          >
            <img
              src={item.images[0]}
              alt={item.name}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "8px" }}
            />

            <h3 style={{ margin: "10px 0" }}>{item.name}</h3>
            <p>₹ {item.price}</p>

            <button onClick={() => alert("Add to cart coming soon!")}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
