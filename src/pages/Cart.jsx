import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);

  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border p-4 rounded-lg shadow"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover"
                />

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="flex items-center gap-3 mt-2">
                    {/* Quantity Controls */}
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      +
                    </button>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 ml-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Total Section */}
          <div className="text-right mt-6 text-xl font-semibold">
            Total: ₹{totalPrice}
          </div>

          {/* Checkout Button */}
          <div className="flex justify-end mt-4">
            <button
              onClick={() => navigate("/checkout")}
              className="bg-black text-white px-6 py-3 rounded"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;