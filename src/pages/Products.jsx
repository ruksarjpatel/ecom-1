import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Products() {
  const { category: urlCategory } = useParams();
  const { cart, addToCart } = useContext(CartContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(urlCategory || "all");


  useEffect(() => {
    if (urlCategory) {
      setCategory(urlCategory);
    } else {
      setCategory("all");
    }
  }, [urlCategory]);


  const filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;


    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar search={search} setSearch={setSearch} />
      {/* Category Filter Section */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-center gap-3 my-6">
          <button
            onClick={() => setCategory("all")}
            className={`px-4 py-2 rounded-full border ${category === "all" ? "bg-black text-white" : "bg-white"
              }`}
          >
            All
          </button>

          <button
            onClick={() => setCategory("men")}
            className={`px-4 py-2 rounded-full border ${category === "men" ? "bg-black text-white" : "bg-white"
              }`}
          >
            Men
          </button>

          <button
            onClick={() => setCategory("women")}
            className={`px-4 py-2 rounded-full border ${category === "women" ? "bg-black text-white" : "bg-white"
              }`}
          >
            Women
          </button>

          <button
            onClick={() => setCategory("mobile")}
            className={`px-4 py-2 rounded-full border ${category === "mobile" ? "bg-black text-white" : "bg-white"
              }`}
          >
            Mobile
          </button>

          <button
            onClick={() => setCategory("makeup")}
            className={`px-4 py-2 rounded-full border ${category === "makeup" ? "bg-black text-white" : "bg-white"
              }`}
          >
            Makeup
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />))}
      </div>
    </div>
  );
}