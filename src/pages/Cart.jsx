import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">ตะกร้าสินค้า</h2>

      {cart.length === 0 ? (
        <p>ยังไม่มีสินค้า</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />

              <div className="cart-info">
                <div className="cart-name">{item.name}</div>
                <div className="cart-price">{item.price} บาท</div>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(index)}
              >
                ลบ
              </button>
            </div>
          ))}

          <div className="cart-total">
            รวมทั้งหมด: {total} บาท
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;