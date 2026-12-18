function Cabecalho() {
  return (
    <header className="cabecalho">
      <img
        src="/imagens/logoTech.jpeg"
        alt="Logo TechStore"
        className="logo"
      />

      <div className="cabecalho-texto">
        <h1>TechStore</h1>
        <p>Sua loja de produtos de informática!</p>
      </div>
    </header>
  );
}

export default Cabecalho;