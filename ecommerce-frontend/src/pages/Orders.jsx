import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/order/my-orders", {
      headers: { Authorization: "Bearer " + token },
    })
      .then(async (res) => {
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.message || "Error fetching orders");
        }
        return res.json();
      })
      .then((data) => {
        console.log("ORDERS:", data);
        setOrders(data);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error)
    return <h2 style={{ padding: "20px", color: "red" }}>❌ {error}</h2>;

  if (orders.length === 0)
    return (
      <h2 style={{ padding: "20px" }}>You have no orders yet.</h2>
    );

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h1 style={{ marginBottom: "25px" }}>Your Orders</h1>

      {orders.map((order) => (
        <div
          key={order.orderId}
          style={{
            background: "#1e1e1e",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "25px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          }}
        >
          <h2 style={{ margin: 0, color: "#4da3ff" }}>
            Order ID: {order.orderId}
          </h2>

          <p style={{ margin: "10px 0", fontSize: "16px" }}>
            <strong>Total Amount:</strong> ₹{order.totalAmount}
          </p>

          <p style={{ margin: "10px 0" }}>
            <strong>Date:</strong>{" "}
            {new Date(order.createdAt).toLocaleString()}
          </p>

          <h3 style={{ marginTop: "15px", marginBottom: "10px" }}>
            Items:
          </h3>

          {order.OrderItems.map((item) => (
            <div
              key={item.orderItemId}
              style={{
                display: "flex",
                gap: "20px",
                background: "#252525",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "12px",
              }}
            >
              <img
                src={
                  item.Product?.images?.[0] ||
                  "https://via.placeholder.com/100"
                }
                alt={item.Product?.name}
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "10px",
                  objectFit: "cover",
                }}
              />

              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: "8px" }}>
                  {item.Product?.name}
                </h3>

                <p style={{ margin: "5px 0" }}>
                  Qty: {item.quantity} × ₹{item.priceAtPurchase}
                </p>

                <p
                  style={{
                    margin: "5px 0",
                    fontWeight: "bold",
                    color: "#4da3ff",
                  }}
                >
                  Subtotal: ₹
                  {item.quantity * item.priceAtPurchase}
                </p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
