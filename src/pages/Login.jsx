import Navbar from "../components/Navbar";
import LoginForm from "../components/LoginForm";
import { Link } from "react-router-dom";
// import loginPage from "..assets/login-page.png";
import loginImage from "../assets/login-page.png";

export default function Login() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Navbar />
      <div className="grid md:grid-cols-2 flex-1">
        <div className="bg-[#fdf6e3] flex items-center justify-center">
          <img
            src={loginImage}
            alt="illustration"
            className="max-h-[80vh] w-auto object-contain"
          />
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center justify-center p-10 bg-white">
          <LoginForm />
          <Link
            to="/products"
            className="mt-4 inline-block bg-black text-white px-6 py-2 rounded-md"
          >
            Go to Products
          </Link>
        </div>
      </div>
    </div>
  );
}