import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      name,
      email,
      cardNumber,
      expiry,
      cvv,
      items: cart,
    };

    console.log("🧾 Order Data:", orderData); // Replace with backend POST later

    navigate("/success");
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Checkout</h2>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Items in Cart:</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - {item.price}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Full Name</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded-lg"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full border px-3 py-2 rounded-lg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Card Number</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded-lg"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block font-medium mb-1">Expiry</label>
              <input
                type="text"
                placeholder="MM/YY"
                className="w-full border px-3 py-2 rounded-lg"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
              />
            </div>
            <div className="w-1/2">
              <label className="block font-medium mb-1">CVV</label>
              <input
                type="text"
                className="w-full border px-3 py-2 rounded-lg"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 font-bold rounded-lg hover:bg-green-700"
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
