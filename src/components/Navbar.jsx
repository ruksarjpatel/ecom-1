import { Search, Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";


export default function Navbar({ search, setSearch }) {
  return (
    <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">

      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-wide">BEWAKOOF</h1>
      {/* <h1 className="text-lg font-medium tracking-wide hover:text-yellow-500 transition">MEN</h1>
      <h1 className="text-lg font-medium tracking-wide hover:text-yellow-500 transition">WOMEN</h1>
      <h1 className="text-lg font-medium tracking-wide hover:text-yellow-500 transition">MOBILE COVERS</h1> */}

      {/* <div className="flex gap-8 items-center text-sm font-medium">
        <Link to="/products/men" className="text-sm font-medium hover:border-b-2 hover:border-black transition">
          MEN
        </Link>

        <Link to="/products/women" className="text-sm font-medium hover:border-b-2 hover:border-black transition">
          WOMEN
        </Link>

        <Link to="/products/mobile-covers" className="text-sm font-medium hover:border-b-2 hover:border-black transition">
          MOBILE COVERS
        </Link>
      </div> */}

      {/* Search Bar */}
      <div className="hidden md:flex items-right bg-gray-100 px-4 py-2 rounded-md w-[400px]">
        <Search size={18} className="text-gray-500 mr-2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by product, category or collection"
          className="bg-transparent flex-1 focus:outline-none text-sm"
        />
      </div>


      {/* Right Section */}
      <div className="flex items-center gap-6 text-sm">
        <span className="cursor-pointer hover:text-black text-gray-700">
          Login
        </span>
        <Link
          to="/wishlist">
          <Heart size={20}
            className="cursor-pointer text-gray-700" />
        </Link>
        <Link
          to="/cart">
          <ShoppingCart size={20}
            className="cursor-pointer text-gray-700" />
        </Link>
        <Link
          to="/products/makeup"
          className="hover:text-pink-500 transition"
        >Makeup</Link>
      </div>

    </nav>
  );
}