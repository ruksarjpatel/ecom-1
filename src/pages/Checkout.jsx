import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [payment, setPayment] = useState("");

  const [address, setAddress] = useState({
    name: "",
    address: "",
    phone: ""
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleOrder = () => {
    if (!address.name || !address.address || !address.phone) {
      alert("Please fill all address details");
      return;
    }

    if (!payment) {
      alert("Please select a payment method");
      return;
    }

    clearCart();
    navigate("/order-success");
  };

  if (cart.length === 0) {
    return <p className="p-6">Your cart is empty</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">

      <h1 className="text-2xl font-bold">Checkout</h1>

      {/* Address Form */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Delivery Address</h2>

        <input
          placeholder="Full Name"
          className="w-full border p-2 rounded"
          onChange={(e) => setAddress({ ...address, name: e.target.value })}
        />

        <input
          placeholder="Address"
          className="w-full border p-2 rounded"
          onChange={(e) => setAddress({ ...address, address: e.target.value })}
        />

        <input
          placeholder="Phone Number"
          className="w-full border p-2 rounded"
          onChange={(e) => setAddress({ ...address, phone: e.target.value })}
        />
      </div>

      {/* Cart Summary */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Order Summary</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between">
            <p>{item.name} (x{item.quantity})</p>
            <p>₹{item.price * item.quantity}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold">Total: ₹{total}</h2>

      {/* Payment */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Payment Method</h2>

        <button
          onClick={() => setPayment("UPI")}
          className={`w-full py-2 rounded transition ${
            payment === "UPI" ? "bg-blue-700" : "bg-blue-500"
          } text-white hover:scale-105`}
        >
          💳 Pay with UPI
        </button>

        <button
          onClick={() => setPayment("COD")}
          className={`w-full py-2 rounded transition ${
            payment === "COD" ? "bg-green-700" : "bg-green-500"
          } text-white hover:scale-105`}
        >
          🚚 Cash on Delivery
        </button>

        <button
          onClick={() => setPayment("Card")}
          className={`w-full py-2 rounded transition ${
            payment === "Card" ? "bg-purple-700" : "bg-purple-500"
          } text-white hover:scale-105`}
        >
          💳 Card Payment
        </button>
      </div>

      {/* Place Order */}
      <button
        onClick={handleOrder}
        className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition"
      >
        Place Order
      </button>

    </div>
  );
}

export default Checkout;