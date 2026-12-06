
function Header({ totalLoans, isDark, onToggleTheme }) {
  return (
    <header className="bg-[#f8dce5] text-[#a64c69] border-b-2 border-[#edbfd0]">
      <div className="max-w-7xl mx-auto px-5 py-5">
        <div className="flex items-center justify-between gap-3">

          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold">
              🎀 Biblioteca da Hello Kitty
            </h1>

            <p className="hidden sm:inline text-sm mt-1">
              Um cantinho para grandes histórias ♡
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">
              Empréstimos ({totalLoans})
            </span>

            <button
              onClick={onToggleTheme}
              className="bg-white hover:bg-[#fceaf0] rounded-full p-2 shadow-sm transition focus:outline-2 focus:outline-offset-2 focus:outline-[#a64c69]"
              aria-label="Alternar tema"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;
