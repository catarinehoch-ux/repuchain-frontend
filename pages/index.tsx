import { useState } from "react";
import WalletConnect from "../components/WalletConnect";

interface Product {
  id: number;
  name: string;
  price: number;
}

export default function Home() {
  const [walletConnected, setWalletConnected] = useState(false);

  const products: Product[] = [
    { id: 1, name: "🎧 Fone de ouvido", price: 10 },
    { id: 2, name: "📚 Curso online", price: 5 },
    { id: 3, name: "🎨 Arte digital NFT", price: 20 },
  ];

  const handleBuy = (product: Product) => {
    if (!walletConnected) {
      alert("Conecte sua carteira primeiro!");
      return;
    }
    alert(`Você comprou: ${product.name} por ${product.price} SUI`);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#2563eb" }}>RepuChain Marketplace</h1>

      {/* Botão de conectar carteira */}
      <WalletConnect onConnect={() => setWalletConnected(true)} />

      <div style={{ marginTop: "20px" }}>
        <h2>Produtos disponíveis</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {products.map((product) => (
            <li
              key={product.id}
              style={{
                marginBottom: "15px",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
              }}
            >
              <span>{product.name} - {product.price} SUI</span>
              <button
                onClick={() => handleBuy(product)}
                style={{
                  marginLeft: "15px",
                  padding: "5px 10px",
                  backgroundColor: "#10b981",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Comprar
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
