import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

const Navbar = ({ menus }) => {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">
      <div className="nav-logo">
        CHOACH YO STORE 🛒
      </div>

      <ul className="nav-links">
        {menus.map((item, index) => (
          <li key={index}>
            <Link to={item.path}>
              {item.label}
              {/* ถ้าเป็นเมนูตะกร้า ให้แสดงจำนวน */}
              {item.path === "/cart" && cart.length > 0 && (
                <span style={{ marginLeft: "5px", color: "red" }}>
                  ({cart.length})
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;