import "../styles/Cart.css";
import { useNavigate } from "react-router-dom";

const Cart = ({ cart, setCart }) => {

  const navigate = useNavigate();

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <p>{item.name}</p>
          <p>₹{item.price}</p>
          <button onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={() => navigate("/payment")}>
        Proceed to Payment
      </button>
    </div>
  );
};

export default Cart;