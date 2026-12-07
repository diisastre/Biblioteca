
function LoanPanel({ emprestimos, onReturn }) {
  return (
    <section className="max-w-7xl mx-auto px-5 py-6">
      <div className="bg-[#f8dce5] border border-[#efc2d1] rounded-2xl p-5 dark:bg-[#3b2632] dark:border-[#684052] transition-colors duration-300">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-serif font-bold text-[#a64c69] dark:text-[#f8dce5]">
            ♡ Meus empréstimos
          </h2>

          <span className="bg-white text-[#a64c69] rounded-full px-3 py-1 text-sm font-semibold dark:bg-[#684052] dark:text-[#f8dce5]">
            {emprestimos.length} livros
          </span>
        </div>

        {emprestimos.length === 0 ? (
          <p className="text-sm text-[#966477] dark:text-[#d9b6c5]">
            Você ainda não possui livros emprestados.
          </p>
        ) : (
          <div className="space-y-3">
            {emprestimos.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-xl p-3 flex items-center justify-between gap-3 dark:bg-[#523344]"
              >
                <div>
                  <h3 className="font-semibold text-[#754357] dark:text-[#f8dce5]">
                    {book.title}
                  </h3>

                  <p className="text-sm text-[#966477] dark:text-[#d9b6c5]">
                    {book.author}
                  </p>
                </div>

                <button
                  onClick={() => onReturn(book.id)}
                  className="bg-[#a64c69] text-white px-4 py-2 rounded-full text-sm hover:bg-[#bd7892] focus:outline-2 focus:outline-offset-2 focus:outline-[#a64c69] transition"
                >
                  Devolver
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default LoanPanel;
