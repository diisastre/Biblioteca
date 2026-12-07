
function FilterBar({ genres, activeGenre, onGenreChange }) {
  const allGenres = ["Todos", ...genres];

  return (
    <nav className="bg-[#a64c69] text-white shadow-sm dark:bg-[#4a2c3b] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 py-3">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          {allGenres.map((genre) => (
            <button
              key={genre}
              onClick={() => onGenreChange(genre)}
              aria-pressed={activeGenre === genre}
              className={`px-4 py-2 rounded-full text-sm font-medium transition
                hover:bg-[#d68ba5] dark:hover:bg-[#684052]
                focus:outline-2 focus:outline-offset-2 focus:outline-white
                ${
                  activeGenre === genre
                    ? "bg-white text-[#a64c69] dark:bg-[#f8dce5] dark:text-[#754357]"
                    : "text-white"
                }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default FilterBar;
