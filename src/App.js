function App() {
  const params = new URLSearchParams(window.location.search);

  const orderId = params.get("orderId");
  const amount = params.get("amount");
  const email = params.get("email");

  return (
    <div
      style={{
        maxWidth: "480px",
        margin: "40px auto",
        padding: "24px",
        border: "1px solid #e5e5e5",
        borderRadius: "8px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <h2 style={{ marginBottom: "8px" }}>Pay with Crypto</h2>

      <p style={{ color: "#555", marginBottom: "24px" }}>
        Complete your order using crypto or card.
      </p>

      <hr />

      <p><strong>Order ID:</strong> {orderId}</p>
      <p><strong>Amount:</strong> ₹{amount}</p>
      <p><strong>Email:</strong> {email || "Provided at checkout"}</p>

      <hr />

      <p><strong>Supported payment methods:</strong></p>
      <ul>
        <li>USDC</li>
        <li>USDT</li>
        <li>Any supported blockchain</li>
        <li>Credit</li>
      </ul>

      <button
        style={{
          width: "100%",
          padding: "14px",
          fontSize: "16px",
          marginTop: "20px",
          cursor: "pointer"
        }}
        onClick={() =>
          alert("Kima crypto payment widget will open here later")
        }
      >
        Pay Now
      </button>

      <p style={{ fontSize: "12px", color: "#777", marginTop: "16px" }}>
        Your order will be confirmed immediately after payment.
      </p>
    </div>
  );
}

export default App;
