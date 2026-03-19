import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);
  // const { removeFromWishlist } = useContext(WishlistContext);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600 mt-1">₹{product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition rounded cursor-pointer"
        >
          Add to Cart
        </button>

        <button
          onClick={() => addToWishlist(product)}
          className="bg-purple-500 text-white px-3 py-2 rounded cursor-pointer"
        >
          ❤ Wishlist
        </button>
        
        {/* <button
          onClick={() => {
            addToCart(item);
            removeFromWishlist(item.id);
          }}
        >
          Move to Cart
        </button> */}

      </div>
    </div>
  );
}