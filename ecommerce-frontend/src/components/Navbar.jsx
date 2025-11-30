import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: "#111",
        padding: "15px 25px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      {/* LEFT - LOGO */}
      <Link
        to="/"
        style={{
          color: "white",
          fontSize: "22px",
          fontWeight: "bold",
          textDecoration: "none",
        }}
      >
        E-Commerce
      </Link>

      {/* RIGHT - NAV LINKS */}
      <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
        <NavItem to="/products" label="Products" />
        <NavItem to="/cart" label="Cart" />
        <NavItem to="/orders" label="Orders" />

        {!token ? (
          <NavItem to="/login" label="Login" />
        ) : (
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 16px",
              background: "#d42626",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "15px",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

function NavItem({ to, label }) {
  return (
    <Link
      to={to}
      style={{
        color: "white",
        textDecoration: "none",
        fontSize: "16px",
        transition: "0.25s",
      }}
      onMouseEnter={(e) => (e.target.style.color = "#4da3ff")}
      onMouseLeave={(e) => (e.target.style.color = "white")}
    >
      {label}
    </Link>
  );
}
