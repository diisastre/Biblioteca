
import BookCard from "./BookCard";

function BookGrid({ books, emprestimos, onBorrow }) {
  return (
    <section className="max-w-7xl mx-auto px-5 py-8">

      <div className="mb-6">
        <h2 className="text-2xl font-serif font-bold text-[#a64c69]">
          Nosso catálogo
        </h2>

        <p className="text-sm text-[#966477] mt-1">
          Encontre sua próxima história favorita ♡
        </p>
      </div>

      {books.length === 0 ? (
        <p className="text-center text-[#966477] py-10">
          Nenhum livro encontrado neste gênero.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              isLoaned={emprestimos.some(
                (item) => item.id === book.id
              )}
              onBorrow={onBorrow}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default BookGrid;
