import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="min-h-screen bg-green-100 flex flex-col items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-md text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Order Placed Successfully!</h1>
        <p className="text-gray-700 mb-6">
          Thank you for your purchase. You’ll receive an email confirmation shortly.
        </p>
        <Link
          to="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export default Success;
