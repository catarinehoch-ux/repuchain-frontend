import { useState } from "react";

// Produtos de exemplo
const produtos = [
  { id: 1, nome: "NFT Arte 1", preco: 50 },
  { id: 2, nome: "NFT Arte 2", preco: 80 },
  { id: 3, nome: "NFT Arte 3", preco: 30 },
];

export default function Marketplace() {
  const [reputacao, setReputacao] = useState(200); // saldo inicial
  const [carrinho, setCarrinho] = useState<{ id: number; nome: string; preco: number }[]>([]);
  const [filtro, setFiltro] = useState("");

  const produtosFiltrados = produtos.filter((p) =>
    p.nome.toLowerCase().includes(filtro.toLowerCase())
  );

  const adicionarAoCarrinho = (produto) => {
    setCarrinho([...carrinho, produto]);
  };

  const finalizarCompra = () => {
    const total = carrinho.reduce((sum, p) => sum + p.preco, 0);
    if (reputacao >= total) {
      setReputacao(reputacao - total);
      alert(`Compra realizada! Você gastou ${total} RepuCoins.`);
      setCarrinho([]);
    } else {
      alert(`Saldo insuficiente! Total: ${total}, Saldo: ${reputacao}`);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Marketplace RepuChain</h1>
      <p>Saldo de RepuCoins: {reputacao}</p>

      <hr />

      <h2>Buscar produtos</h2>
      <input
        type="text"
        placeholder="Digite o nome do produto"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        style={{ padding: "0.5rem", marginBottom: "1rem", width: "300px" }}
      />

      <h2>Produtos</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {produtosFiltrados.map((produto) => (
          <div
            key={produto.id}
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              width: "150px",
              borderRadius: "5px",
              textAlign: "center",
            }}
          >
            <p>{produto.nome}</p>
            <p>Preço: {produto.preco} RepuCoins</p>
            <button onClick={() => adicionarAoCarrinho(produto)}>Adicionar</button>
          </div>
        ))}
      </div>

      <hr />

      <h2>Carrinho</h2>
      {carrinho.length === 0 ? (
        <p>O carrinho está vazio</p>
      ) : (
        <div>
          <ul>
            {carrinho.map((p, idx) => (
              <li key={idx}>
                {p.nome} - {p.preco} RepuCoins
              </li>
            ))}
          </ul>
          <p>Total: {carrinho.reduce((sum, p) => sum + p.preco, 0)}</p>
          <button onClick={finalizarCompra}>Finalizar Compra</button>
        </div>
      )}
    </div>
  );
}
