
function Footer() {
  return (
    <footer className="bg-[#a64c69] text-white mt-10 dark:bg-[#291c24] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 py-8">
        <div className="text-center">
          <h2 className="text-xl font-serif font-bold">
            🎀 Biblioteca da Hello Kitty
          </h2>

          <p className="text-sm mt-2 text-[#fceaf0]">
            Um cantinho especial para quem ama histórias.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-5 text-sm">
            <a href="#catalogo" className="hover:underline">
              Catálogo
            </a>

            <a href="#emprestimos" className="hover:underline">
              Empréstimos
            </a>

            <a href="#reservas" className="hover:underline">
              Reservas
            </a>
          </div>

          <p className="text-xs text-[#f8dce5] mt-6">
            © 2026 Biblioteca da Hello Kitty — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
