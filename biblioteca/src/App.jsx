import { useState } from "react";

import { books, genres } from "./data/books";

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
              onBorrow={(book) =>
                setEmprestimos((current) => [...current, book])
              }
            />
          </div>

          <div id="emprestimos">
            <LoanPanel
              emprestimos={emprestimos}
              onReturn={(bookId) =>
                setEmprestimos((current) =>
                  current.filter((book) => book.id !== bookId)
                )
              }
            />
          </div>

          <div id="reservas">
            <ReservationForm onReserve={(email) => console.log(email)} />
          </div>

          <ActivityPanel />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;