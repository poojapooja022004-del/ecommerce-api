import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/cart/my-cart", {
      headers: { Authorization: "Bearer " + token },
    })
      .then(async (res) => {
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.message || "Unauthorized");
        }
        return res.json();
      })
      .then((data) => setCart(data))
      .catch((err) => setError(err.message));
  }, []);

  const updateQuantity = async (cartItemId, newQty) => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/cart/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ cartItemId, quantity: newQty }),
    });

    if (!res.ok) return alert("Cannot update quantity");

    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      ),
    }));
  };

  const removeItem = async (cartItemId) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:5000/api/cart/remove/${cartItemId}`,
      {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      }
    );

    if (!res.ok) return alert("Cannot remove item");

    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.cartItemId !== cartItemId),
    }));
  };

  if (error)
    return <h2 style={{ padding: 20, color: "red" }}>❌ {error}</h2>;

  if (!cart) return <h2 style={{ padding: 20 }}>Loading Cart...</h2>;

  if (!cart.items.length)
    return <h2 style={{ padding: 20 }}>Your cart is empty</h2>;

  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.quantity * parseFloat(item.priceAtPurchase),
    0
  );

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h1 style={{ marginBottom: "30px" }}>Your Cart</h1>

      {cart.items.map((item) => {
        const product = item.Product;
        const price = parseFloat(item.priceAtPurchase);
        const subtotal = price * item.quantity;

        return (
          <div
            key={item.cartItemId}
            style={{
              display: "flex",
              gap: "20px",
              padding: "18px",
              background: "#1f1f1f",
              borderRadius: "12px",
              marginBottom: "18px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.45)",
              alignItems: "center",
            }}
          >
            {/* PRODUCT IMAGE */}
            <img
              src={
                product?.images?.[0] ||
                "https://via.placeholder.com/120?text=No+Image"
              }
              alt={product.name}
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "10px",
                objectFit: "cover",
              }}
            />

            {/* PRODUCT INFO */}
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: "0 0 8px", fontSize: "20px" }}>
                {product.name}
              </h2>

              <p style={{ margin: "5px 0", fontSize: "16px" }}>
                <strong>Price:</strong> ₹{price}
              </p>

              <p
                style={{
                  margin: "5px 0",
                  color: "#4da3ff",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                <strong>Subtotal:</strong> ₹{subtotal}
              </p>

              {/* QUANTITY & REMOVE */}
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "12px",
                  alignItems: "center",
                }}
              >
                <button
                  onClick={() =>
                    item.quantity > 1
                      ? updateQuantity(item.cartItemId, item.quantity - 1)
                      : removeItem(item.cartItemId)
                  }
                  style={btnGray}
                >
                  –
                </button>

                <span style={{ fontSize: "18px", fontWeight: "bold" }}>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    updateQuantity(item.cartItemId, item.quantity + 1)
                  }
                  style={btnGreen}
                >
                  +
                </button>

                <button
                  onClick={() => removeItem(item.cartItemId)}
                  style={btnRed}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* CART SUMMARY */}
      <div
        style={{
          padding: "20px",
          marginTop: "30px",
          background: "#252525",
          borderRadius: "12px",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.4)",
        }}
      >
        <h2>Cart Summary</h2>

        <p style={{ margin: "8px 0", fontSize: "18px" }}>
          <strong>Total Amount:</strong> ₹{totalPrice}
        </p>

        <button
          onClick={() => alert("Proceed to checkout clicked")}
          style={btnBlue}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

/* BUTTON STYLES */
const btnGray = {
  padding: "8px 14px",
  background: "#555",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnGreen = {
  padding: "8px 14px",
  background: "green",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnRed = {
  padding: "8px 16px",
  background: "#d42626",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnBlue = {
  marginTop: "15px",
  padding: "12px 20px",
  background: "#0066ff",
  color: "white",
  fontSize: "16px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  width: "100%",
};
