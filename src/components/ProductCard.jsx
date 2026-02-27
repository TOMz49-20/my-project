import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./ProductCard.css";

const ProductCard = (props) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img
        src={props.image}
        alt={props.name}
        style={{ width: "150px" }}
      />

      <h3>{props.name}</h3>
      <p>ราคา: {props.price} บาท</p>

      <button
        onClick={() =>
          addToCart({
            id: props.id,
            name: props.name,
            price: props.price,
            image: props.image
          })
        }
      >
        เพิ่มลงตะกร้า
      </button>
    </div>
  );
};

export default ProductCard;