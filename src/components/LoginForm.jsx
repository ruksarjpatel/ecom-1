import SocialButton from "./SocialButton";

export default function LoginForm() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <h2 className="text-2xl font-semibold text-center mb-2">
        Log In / Sign up
      </h2>

      <p className="text-gray-500 text-center mb-6 text-sm">
        for latest trends, exciting offers and everything Bewakoof!
      </p>

      <input
        type="text"
        placeholder="Enter Mobile Number"
        className="w-full border rounded-md px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-teal-400"
      />

      <button className="w-full bg-teal-500 text-white py-3 rounded-md font-semibold tracking-wide hover:bg-teal-600 transition">
        CONTINUE
      </button>

      <div className="flex items-center my-6">
        <div className="flex-1 h-px bg-gray-300"></div>
        <span className="px-4 text-gray-500 text-sm">OR</span>
        <div className="flex-1 h-px bg-gray-300"></div>
      </div>

      <SocialButton text="CONTINUE WITH EMAIL" />
      <div className="flex gap-4 mt-4">
        <SocialButton text="GOOGLE" />
        <SocialButton text="FACEBOOK" />
      </div>

      <p className="text-xs text-gray-500 mt-6 text-center">
        By creating an account or logging in, you agree to our
        <span className="text-teal-500"> Terms & Conditions </span>
        and
        <span className="text-teal-500"> Privacy Policy</span>.
      </p>
    </div>
  );
}