
import { useState } from 'react'

import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'

import { books as initialBooks, genres } from './data/books'

function App() {
  const [books, setBooks] = useState(initialBooks)
  const [selectedGenre, setSelectedGenre] = useState('Todos')

  const filteredBooks =
    selectedGenre === 'Todos'
      ? books
      : books.filter((book) => book.genre === selectedGenre)

  function handleLoan(bookId) {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId
          ? { ...book, available: false }
          : book
      )
    )
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        <FilterBar
          genres={genres}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
        />

        <BookGrid
          books={filteredBooks}
          onLoan={handleLoan}
        />
      </main>
    </div>
  )
}

export default App
