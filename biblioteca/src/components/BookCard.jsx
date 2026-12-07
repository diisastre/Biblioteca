
import { useState } from "react";

function BookCard({ book, isLoaned, onBorrow }) {
  const { title, author, genre, pages, available } = book;

  const [checking, setChecking] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState("");

  const canBorrow = available && !isLoaned;

  function checkAvailability() {
    setChecking(true);
    setAvailabilityMessage("");

    new Promise((resolve) => {
      setTimeout(() => {
        resolve(available && !isLoaned);
      }, 1200);
    }).then((result) => {
      setChecking(false);
      setAvailabilityMessage(
        result
          ? "Este livro está disponível!"
          : "Este livro não está disponível no momento."
      );
    });
  }

  return (
    <article className="group bg-white border border-[#efc2d1] rounded-2xl p-4 shadow-sm hover:shadow-lg transition duration-300 dark:bg-[#3b2632] dark:border-[#684052]">
      <div className="bg-[#f8dce5] rounded-xl h-48 flex items-center justify-center mb-4 overflow-hidden dark:bg-[#523344]">
        <div className="w-28 h-36 bg-white rounded-lg shadow-md flex flex-col items-center justify-center border-2 border-[#edbfd0] group-hover:scale-105 transition duration-300 dark:bg-[#684052] dark:border-[#8b536c]">
          <span className="text-3xl">🎀</span>
          <span className="text-[#a64c69] font-serif font-bold text-center text-sm px-2 mt-2 dark:text-[#f8dce5]">
            {title}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#bd7892] dark:text-[#e5a8bf]">
          {genre}
        </span>

        <h3 className="text-lg font-serif font-bold text-[#754357] dark:text-[#f8dce5]">
          {title}
        </h3>

        <p className="text-sm text-[#966477] dark:text-[#d9b6c5]">
          {author}
        </p>

        <p className="text-xs text-[#a47788] dark:text-[#c99aaa]">
          {pages} páginas
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#f3dce4] dark:border-[#684052]">
        <p className={`text-xs font-medium mb-3 ${
          !available
            ? "text-red-500"
            : isLoaned
              ? "text-[#bd7892] dark:text-[#e5a8bf]"
              : "text-green-600 dark:text-green-400"
        }`}>
          {!available ? "Indisponível" : isLoaned ? "Emprestado" : "Disponível"}
        </p>

        <button
          onClick={() => onBorrow(book)}
          disabled={!canBorrow}
          className="w-full rounded-full py-2 text-sm font-semibold transition bg-[#a64c69] text-white hover:bg-[#bd7892] focus:outline-2 focus:outline-offset-2 focus:outline-[#a64c69] disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed dark:bg-[#a64c69] dark:hover:bg-[#bd7892] dark:disabled:bg-[#523344] dark:disabled:text-[#b99aaa]"
        >
          {isLoaned ? "Emprestado" : available ? "Emprestar" : "Indisponível"}
        </button>

        <button
          onClick={checkAvailability}
          disabled={checking}
          className="w-full mt-2 rounded-full py-2 text-sm font-semibold border border-[#a64c69] text-[#a64c69] hover:bg-[#f8dce5] disabled:opacity-50 dark:text-[#f8dce5] dark:border-[#bd7892] dark:hover:bg-[#523344]"
        >
          {checking ? "Consultando..." : "Consultar disponibilidade"}
        </button>

        {availabilityMessage && (
          <p className="text-xs text-center mt-3 text-[#754357] dark:text-[#f8dce5]">
            {availabilityMessage}
          </p>
        )}
      </div>
    </article>
  );
}

export default BookCard;
