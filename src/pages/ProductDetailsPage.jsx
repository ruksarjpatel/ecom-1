import { useParams, useNavigate } from "react-router-dom";
import productsData from "../data/products";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = productsData.find(
    (item) => item.id === Number(id)
  );

  // ⭐ Reviews state
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({
    user: "",
    rating: "",
    comment: "",
  });

  // ⭐ Load from localStorage
  useEffect(() => {
    if (!product) return;

    const stored = localStorage.getItem(`reviews-${product.id}`);
    if (stored) {
      setReviews(JSON.parse(stored));
    } else {
      setReviews(product.reviews || []);
    }
  }, [product]);

  // ⭐ Save to localStorage
  useEffect(() => {
    if (product) {
      localStorage.setItem(
        `reviews-${product.id}`,
        JSON.stringify(reviews)
      );
    }
  }, [reviews, product]);

  // ⭐ Average Rating
  const getAverageRating = () => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((acc, r) => acc + r.rating, 0);
    return total / reviews.length; // keep number
  };

  // ⭐ Star UI
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;

    return (
      <div className="text-yellow-500">
        {"★".repeat(fullStars)}
        {"☆".repeat(emptyStars)}
      </div>
    );
  };

  // ⭐ Add Review
  const handleAddReview = () => {
    if (!newReview.user || !newReview.rating || !newReview.comment) {
      alert("Please fill all fields");
      return;
    }

    const review = {
      ...newReview,
      rating: Number(newReview.rating),
      id: Date.now(),
      date: new Date().toLocaleDateString(),
    };

    setReviews([review, ...reviews]);

    setNewReview({
      user: "",
      rating: "",
      comment: "",
    });
  };

  if (!product) {
    return <p className="text-center mt-10">Product not found</p>;
  }

  const avgRating = getAverageRating();

  return (
    <div className="bg-amber-50 max-w-5xl mx-auto p-6">

      {/* Top Section */}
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

          {/* ⭐ Rating */}
          <div className="mt-3">
            {renderStars(avgRating)}
            <p className="text-sm text-gray-500">
              {avgRating.toFixed(1)} / 5 ({reviews.length} reviews)
            </p>
          </div>

          <div className="mt-4 space-y-4 text-gray-700">

            {typeof product.description === "string" ? (
              <p>{product.description}</p>
            ) : (
              <>
                <p>{product.description?.about}</p>

                <div>
                  <h3 className="font-semibold text-black">Highlights:</h3>
                  <ul className="list-disc pl-5">
                    {product.description?.highlights?.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-black">Product Details:</h3>
                  <p><b>Brand:</b> {product.description?.details?.brand}</p>
                  <p><b>Material:</b> {product.description?.details?.material}</p>
                  <p><b>Fit:</b> {product.description?.details?.fit}</p>
                  <p><b>Origin:</b> {product.description?.details?.origin}</p>
                </div>
              </>
            )}

            <p><b>Category:</b> {product.category}</p>
            <p><b>Delivery:</b> Free delivery within 3-5 days</p>
            <p><b>Returns:</b> 7-day easy return policy</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => addToCart(product)}
              className="bg-black text-white px-6 py-3 rounded hover:bg-gray-500 hover:scale-105 transition"
            >
              Add to Cart
            </button>

            <button
              onClick={() => navigate("/checkout")}
              className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-700 hover:scale-105 transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* ⭐ Reviews Section */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>

        {reviews.length === 0 && (
          <p className="text-gray-500">No reviews yet</p>
        )}

        {reviews.map((r) => (
          <div key={r.id} className="border p-3 mb-3 rounded bg-white">
            <p className="font-semibold">{r.user}</p>
            {renderStars(r.rating)}
            <p>{r.comment}</p>
            <small className="text-gray-400">{r.date}</small>
          </div>
        ))}
      </div>

      {/* ⭐ Add Review */}
      <div className="mt-8 bg-white p-4 rounded">
        <h3 className="font-semibold mb-2">Write a Review</h3>

        <input
          type="text"
          placeholder="Your name"
          value={newReview.user}
          onChange={(e) =>
            setNewReview({ ...newReview, user: e.target.value })
          }
          className="border p-2 w-full mb-2"
        />

        <select
          value={newReview.rating}
          onChange={(e) =>
            setNewReview({ ...newReview, rating: e.target.value })
          }
          className="border p-2 w-full mb-2"
        >
          <option value="">Select Rating</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>

        <textarea
          placeholder="Write your review"
          value={newReview.comment}
          onChange={(e) =>
            setNewReview({ ...newReview, comment: e.target.value })
          }
          className="border p-2 w-full mb-2"
        />

        <button
          onClick={handleAddReview}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Submit Review
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;