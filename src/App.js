import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar.jsx";
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Cart from './pages/Cart';

function App() {

  const menuData = [
    { label: "หน้าแรก", path: "/" },
    { label: "สินค้า", path: "/products" },
    { label: "ติดต่อ", path: "/contact" },
    { label: "ตะกร้า", path: "/cart" }   // 🔥 เพิ่มเมนูตะกร้า
  ];

  return (
    <BrowserRouter>
      <CartProvider>   {/* 🔥 ครอบตรงนี้ */}
        <Navbar menus={menuData} />

        <main style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} /> {/* 🔥 เพิ่ม route */}
          </Routes>
        </main>

      </CartProvider>
    </BrowserRouter>
  );
}

export default App;