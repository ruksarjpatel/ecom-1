import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      
      {/* Success Icon */}
      <div className="text-green-500 text-6xl mb-4">✅</div>

      <h1 className="text-2xl font-bold mb-2">
        Order Placed Successfully!
      </h1>

      <p className="text-gray-600 mb-6">
        Thank you for shopping with us 🎉
      </p>

      <button
        onClick={() => navigate("/")}
        className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default OrderSuccess;