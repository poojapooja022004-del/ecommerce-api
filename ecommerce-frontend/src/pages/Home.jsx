import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Load featured products
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setFeatured(data.data.slice(0, 4)));

    // Premium hand-picked categories
    setCategories([
      {
        name: "Laptops",
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Mobiles",
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Headphones",
        img: "https://images.unsplash.com/photo-1516368703560-0769e7a35d8f?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Accessories",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      },
    ]);
  }, []);

  return (
    <div style={{ color: "white", padding: "20px" }}>
      
      {/* ======================= BANNER ======================= */}
      <div
        style={{
          width: "100%",
          height: "360px",
          background:
            "url(https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "14px",
          marginTop: "20px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "14px",
          }}
        >
          <h1 style={{ fontSize: "40px", fontWeight: "bold" }}>
            Welcome to the Best Online Store
          </h1>
        </div>
      </div>

      {/* ======================= CATEGORIES ======================= */}
      <h2 style={{ marginBottom: "20px" }}>Shop by Category</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {categories.map((cat, index) => (
          <div
            key={index}
            style={{
              background: "#1f1f1f",
              padding: "15px",
              borderRadius: "12px",
              textAlign: "center",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <img
              src={cat.img}
              alt={cat.name}
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
            <h3>{cat.name}</h3>
          </div>
        ))}
      </div>

      {/* ======================= FEATURED PRODUCTS ======================= */}
      <h2 style={{ marginBottom: "20px" }}>Featured Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "25px",
        }}
      >
        {featured.map((prod) => (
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
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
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
                }}
              />

              <h3>{prod.name}</h3>
              <p style={{ color: "#4da3ff", fontSize: "18px" }}>
                ₹{prod.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
