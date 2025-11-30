import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";


export default function App() {
  return (
    <div>
      <Navbar />

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/orders" element={<Orders />} />
  <Route path="/login" element={<Login />} />
  <Route path="/product/:id" element={<ProductDetails />} />
</Routes>

    </div>
  );
}


