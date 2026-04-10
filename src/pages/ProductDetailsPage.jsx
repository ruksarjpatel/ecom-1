import { useParams } from "react-router-dom";
import productsData from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = productsData.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <p className="text-center mt-10">Product not found</p>;
  }

  return (
    <div className=" bg-amber-50 max-w-5xl mx-auto p-6">

      <div className="grid md:grid-cols-2 gap-8">

        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-contain rounded"
        />

        {/* Details */}
        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>

          <p className="text-xl text-gray-700 mt-2">
            ₹{product.price}
          </p>

          <div className="mt-4 space-y-3 text-gray-600">

            {/* Description */}
            <p>{product.description}</p>

            {/* Category */}
            <p>
              <span className="font-semibold text-black">Category:</span>{" "}
              {product.category}
            </p>

            {/* Delivery */}
            <p>
              <span className="font-semibold text-black">Delivery:</span>{" "}
              Free delivery within 3-5 days
            </p>

            {/* Returns */}
            <p>
              <span className="font-semibold text-black">Returns:</span>{" "}
              7-day easy return policy
            </p>

          </div>

          <div className="flex gap-4 mt-6">
            <button className="bg-black text-white px-6 py-3 rounded
                              hover:bg-gray-500 hover:scale-105
                                transition duration-300">
              Add to Cart
            </button>

            <button className="bg-orange-500 text-white px-6 py-3 rounded
                              hover:bg-orange-700 hover:scale-105
                              transition duration-300">
              Buy Now
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default ProductDetails;