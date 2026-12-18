
import Cabecalho from "./components/Cabecalho";
import Rodape from "./components/Rodape";
import Produto from "./components/Produto";
import produtos from "./Produtos.js";
import "./App.css";

function App() {
  return (
    <>
      <Cabecalho />

      <main className="conteudo">
        <h2>Nossos produtos</h2>

        <div className="lista-produtos">
          {produtos.map((produto) => (
            <Produto
              key={produto.id}
              nome={produto.nome}
              categoria={produto.categoria}
              descricao={produto.descricao}
              preco={produto.preco}
              imagem={produto.imagem}
            />
          ))}
        </div>
      </main>

      <Rodape />
    </>
  );
}

export default App;
