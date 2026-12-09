
import BookCard from './BookCard'

function BookGrid({ books, onLoan }) {
  if (books.length === 0) {
    return (
      <p className="text-center text-slate-500 py-10">
        Nenhum livro encontrado.
      </p>
    )
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          Catálogo de livros
        </h2>

        <span className="text-sm text-slate-500 dark:text-slate-300">
          {books.length} livros encontrados
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onLoan={onLoan}
          />
        ))}
      </div>
    </section>
  )
}

export default BookGrid
