
function FilterBar({ genres, selectedGenre, onGenreChange }) {
  return (
    <section className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
        Filtrar por gênero
      </h2>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onGenreChange('Todos')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            selectedGenre === 'Todos'
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Todos
        </button>

        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => onGenreChange(genre)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              selectedGenre === genre
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </section>
  )
}

export default FilterBar
