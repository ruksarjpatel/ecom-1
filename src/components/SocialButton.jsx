export default function SocialButton({ icon, text }) {
  return (
    <button className="w-full border rounded-md py-3 flex items-center justify-center gap-2 hover:bg-gray-100 transition">
      {icon}
      {text}
    </button>
  );
}