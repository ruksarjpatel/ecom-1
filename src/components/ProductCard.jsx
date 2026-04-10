import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";


export default function ProductCard({ product }) {

  const navigate = useNavigate();
  const { cart, addToCart } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  // const { removeFromWishlist } = useContext(WishlistContext);
  const isInCart = cart.some(item => item.id === product.id);
  const isInWishlist = wishlist.some(item => item.id === product.id);

  const toggleWishlist = () => {
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="bg-yellow-50 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">

      <img
        src={product.image}
        alt={product.name}
        onClick={() => navigate(`/product/${product.id}`)}
    
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600 mt-1">₹{product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className={`px-4 py-2 rounded cursor-pointer text-white ${isInCart ? "bg-gray-600" : "bg-black"
            }`}
        >
          {isInCart ? "Remove from cart" : "Add to Cart"}
        </button>

        <button
          onClick={toggleWishlist}
          className="text-2xl"
        >
          {isInWishlist ? "❤️" : "🤍"}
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