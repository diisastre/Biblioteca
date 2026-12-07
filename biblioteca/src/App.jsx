
import { useState } from "react";

import { books, genres } from "./data/books";
import { emit } from "./lib/eventBus";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";

function App() {
  const [activeGenre, setActiveGenre] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [isDark, setIsDark] = useState(false);

  const filteredBooks =
    activeGenre === "Todos"
      ? books
      : books.filter((book) => book.genre === activeGenre);

  const totalLoans = emprestimos.length;

  function handleBorrow(book) {
    if (
      !book.available ||
      emprestimos.some((item) => item.id === book.id)
    ) {
      return;
    }

    setEmprestimos((current) => [...current, book]);

    emit({
      id: Date.now(),
      message: `Você pegou o livro "${book.title}" emprestado.`,
    });
  }

  function handleReturn(bookId) {
    const book = emprestimos.find((item) => item.id === bookId);

    if (!book) return;

    setEmprestimos((current) =>
      current.filter((item) => item.id !== bookId)
    );

    emit({
      id: Date.now(),
      message: `Você devolveu o livro "${book.title}".`,
    });
  }

  function handleReserve(email) {
    console.log(email);

    emit({
      id: Date.now(),
      message: `Reserva solicitada com o e-mail ${email}.`,
    });
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-[#fff7f9] dark:bg-[#291c24] transition-colors duration-300">
        <Header
          totalLoans={totalLoans}
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
        />

        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onGenreChange={setActiveGenre}
        />

        <main>
          <div id="catalogo">
            <BookGrid
              books={filteredBooks}
              emprestimos={emprestimos}
              onBorrow={handleBorrow}
            />
          </div>

          <div id="emprestimos">
            <LoanPanel
              emprestimos={emprestimos}
              onReturn={handleReturn}
            />
          </div>

          <div id="reservas">
            <ReservationForm onReserve={handleReserve} />
          </div>

          <ActivityPanel />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
