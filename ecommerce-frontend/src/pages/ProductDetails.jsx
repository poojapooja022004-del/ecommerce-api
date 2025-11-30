import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch(() => setError("Unable to load product"));
  }, [id]);

  const addToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Login required!");

    const res = await fetch("http://localhost:5000/api/cart/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ productId: id, quantity: 1 }),
    });

    if (res.ok) alert("Added to cart!");
  };

  if (error) return <h2 style={{ padding: 20, color: "red" }}>{error}</h2>;
  if (!product) return <h2 style={{ padding: 20 }}>Loading...</h2>;

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "1000px",
        margin: "auto",
        display: "flex",
        gap: "40px",
      }}
    >
      {/* LEFT: BIG IMAGE */}
      <img
        src={product.images?.[0] || "https://via.placeholder.com/350"}
        alt={product.name}
        style={{
          width: "350px",
          height: "350px",
          borderRadius: "12px",
          objectFit: "cover",
          boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
        }}
      />

      {/* RIGHT: DETAILS */}
      <div>
        <h1 style={{ marginBottom: "15px" }}>{product.name}</h1>

        <h2
          style={{
            color: "#4da3ff",
            marginBottom: "20px",
          }}
        >
          ₹{product.price}
        </h2>

        <p
          style={{
            lineHeight: "1.6",
            background: "#1f1f1f",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        >
          {product.description}
        </p>

        <button
          onClick={addToCart}
          style={{
            padding: "12px 25px",
            background: "#0066ff",
            color: "white",
            fontSize: "17px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
