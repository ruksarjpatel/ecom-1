import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

// import Men from "./pages/Men";
// import Women from "./pages/Women";
// import MobileCovers from "./pages/MobileCovers";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/products" element={<Products />} />
      {/* <Route path="/products" element={<Products />} /> */}
      <Route path="/products/:category" element={<Products />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />

    </Routes>
  );
}

export default App;