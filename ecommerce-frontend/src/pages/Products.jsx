import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.data)) // API returns { total, page, data }
      .catch(() => alert("Error loading products"));
  }, []);

  const addToCart = async (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      return;
    }

    const res = await fetch("http://localhost:5000/api/cart/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ productId, quantity: 1 }),
    });

    if (!res.ok) {
      const err = await res.json();
      alert(err.message);
      return;
    }

    alert("Added to cart!");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ marginBottom: "25px" }}>Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "30px",
        }}
      >
        {products.map((prod) => (
          <Link
            key={prod.productId}
            to={`/product/${prod.productId}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                background: "#1f1f1f",
                borderRadius: "12px",
                padding: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                transition:
                  "transform 0.25s ease, box-shadow 0.25s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 18px rgba(0,0,0,0.55)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0,0,0,0.4)";
              }}
            >
              {/* PRODUCT IMAGE */}
              <img
                src={
                  prod.images?.[0] ||
                  "https://via.placeholder.com/250?text=No+Image"
                }
                alt={prod.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "12px",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              />

              {/* PRODUCT NAME */}
              <h3 style={{ margin: "8px 0", fontSize: "18px" }}>
                {prod.name}
              </h3>

              {/* PRICE */}
              <p
                style={{
                  margin: "5px 0",
                  color: "#4da3ff",
                  fontSize: "19px",
                  fontWeight: "bold",
                }}
              >
                ₹{prod.price}
              </p>

              {/* ADD TO CART BUTTON */}
              <button
                onClick={(e) => {
                  e.preventDefault(); // prevent navigation when clicking button
                  addToCart(prod.productId);
                }}
                style={{
                  marginTop: "12px",
                  width: "100%",
                  padding: "12px",
                  background: "#005BFF",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "600",
                  transition:
                    "background 0.3s ease, transform 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#0047CC";
                  e.currentTarget.style.transform =
                    "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#005BFF";
                  e.currentTarget.style.transform =
                    "translateY(0)";
                }}
              >
                Add to Cart
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
