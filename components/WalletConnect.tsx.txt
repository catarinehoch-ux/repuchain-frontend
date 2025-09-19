import { useState } from "react";

interface WalletConnectProps {
  onConnect?: () => void;
}

export default function WalletConnect({ onConnect }: WalletConnectProps) {
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    setConnected(true);
    if (onConnect) onConnect();
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {connected ? (
        <p>✅ Carteira conectada!</p>
      ) : (
        <button
          onClick={handleConnect}
          style={{
            padding: "10px 20px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Conectar Carteira
        </button>
      )}
    </div>
  );
}
