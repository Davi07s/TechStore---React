
function Produto({ nome, categoria, descricao, preco, imagem }) {
  return (
    <div className="produto">
      <img src={imagem} alt={nome} />

      <h3>{nome}</h3>

      <p>
        <strong>Categoria:</strong> {categoria}
      </p>

      <p>{descricao}</p>

      <p className="preco">
        R$ {preco.toFixed(2).replace(".", ",")}
      </p>
    </div>
  );
}

export default Produto;
