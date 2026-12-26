import React, { useState } from "react";
import { buildStripeSessionRequest } from "../../shared/src/stripe";

export function App() {
  const [status, setStatus] = useState("Ready");

  const handleUpgrade = () => {
    const payload = buildStripeSessionRequest([{ priceId: "price_velora_pro", quantity: 1 }], "client@velora.dev");
    setStatus(`Prepared checkout for ${payload.customer_email}`);
  };

  return (
    <main style={{ background: "#070b14", color: "#f8fafc", padding: 32 }}>
      <h1>DevLaunch AI &amp; VELORA ENTERPRISE</h1>
      <p>Status: {status}</p>
      <button onClick={handleUpgrade}>Launch Stripe Checkout</button>
    </main>
  );
}
