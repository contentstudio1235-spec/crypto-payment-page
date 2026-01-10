import { useState } from "react";

function App() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handlePay = () => {
    if (!orderId || !email) {
      setError("Please enter Order Number and Email");
      return;
    }

    // Open Kima later
    openKima(orderId, email);
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Pay with Crypto</h2>

      <label>Order Number</label>
      <input
        type="text"
        value={orderId}
        onChange={(e) => setOrderId(e.target.value)}
        placeholder="Example: 1101"
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      <label>Email used in checkout</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button
        onClick={handlePay}
        style={{
          width: "100%",
          padding: 12,
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Pay Now
      </button>
    </div>
  );
}

export default App;
