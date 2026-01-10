import { useState } from "react";

function App() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

const handlePay = () => {
  setError(""); // clear old error first

  if (!orderId.trim() || !email.trim()) {
    setError("Please enter your Order Number and Email");
    return;
  }

  // TEMP placeholder until Kima
  alert("Redirecting to secure crypto payment...");
};


  return (
    <div style={{ maxWidth: 420, margin: "60px auto", fontFamily: "Arial" }}>
      <h2>Pay with Crypto</h2>

      <p>
        Enter the <b>Order Number</b> shown on your Shopify order page
        and the email you used during checkout.
      </p>

      <label>Order Number</label>
      <input
        value={orderId}
        onChange={(e) => setOrderId(e.target.value)}
        placeholder="Example: 1101"
        style={{ width: "100%", padding: 10, marginBottom: 12 }}
      />

      <label>Email</label>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        style={{ width: "100%", padding: 10, marginBottom: 12 }}
      />
{orderId && (
  <div
    style={{
      marginTop: 12,
      padding: 12,
      background: "#f5f5f5",
      borderRadius: 6,
      fontSize: 14
    }}
  >
    <b>Order:</b> #{orderId}
    <br />
    <b>Amount:</b> As shown on your Shopify order page
  </div>
)}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button
        onClick={handlePay}
        style={{
          width: "100%",
          padding: 14,
          background: "#000",
          color: "#fff",
          border: "none",
          cursor: "pointer"
        }}
      >
        Pay Now (Crypto)
      </button>

      <hr style={{ margin: "30px 0" }} />

      <p><b>Supported payment methods:</b></p>
      <ul>
        <li>USDC</li>
        <li>USDT</li>
        <li>All supported blockchains</li>
        <li>Credit / Debit Card</li>
      </ul>

      <p style={{ fontSize: 12, color: "#666" }}>
        Payments are processed securely. Your order will be confirmed after payment.
      </p>
    </div>
<div style={{ marginTop: 20, fontSize: 14 }}>
  <b>What happens next?</b>
  <ol>
    <li>Complete your crypto or card payment</li>
    <li>Your payment is securely processed</li>
    <li>Your Shopify order is marked as paid</li>
    <li>We begin processing your order</li>
  </ol>
</div>


  );
}
<p style={{ fontSize: 13, color: "#555", marginTop: 20 }}>
  Need help? Contact us at <b>support@casanft.shop</b><br />
  Please include your Order Number in the message.
</p>
export default App;
