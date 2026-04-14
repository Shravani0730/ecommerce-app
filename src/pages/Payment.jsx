import { useNavigate } from "react-router-dom";

const Payment = () => {

  const navigate = useNavigate();

  const handlePayment = () => {
    alert("Payment Successful 🎉");
    navigate("/");
  };

  return (
    <div>
      <h2>Payment</h2>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
};

export default Payment;