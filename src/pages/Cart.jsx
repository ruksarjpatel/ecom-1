import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";


function Cart() {

  const { cart, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-4">

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border p-4 rounded-lg shadow"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover"
              />

              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="flex items-center gap-3 mt-2">

                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="bg-gray-200 px-3 py-1 rounded cursor-pointer"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="bg-gray-200 px-3 py-1 rounded cursor-pointer"
                  >
                    +
                  </button>

                  <button
                    onClick={() => navigate("/checkout")}
                    className="bg-black text-white px-4 py-2 rounded"
                  >
                    Proceed to Checkout
                  </button>

                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 roundedcursor-pointer"
              >
                Remove
              </button>

            </div>
          ))}

          <div className="text-right mt-6 text-xl font-semibold">
            Total: ₹{totalPrice}
          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;