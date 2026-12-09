
import { useState } from 'react'
import ReservationForm from './components/ReservationForm'

import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'

import { books as initialBooks, genres } from './data/books'

function App() {
  const [books, setBooks] = useState(initialBooks)
  const [selectedGenre, setSelectedGenre] = useState('Todos')
  const [darkMode, setDarkMode] = useState(false)

  const filteredBooks =
    selectedGenre === 'Todos'
      ? books
      : books.filter((book) => book.genre === selectedGenre)

  const borrowedBooks = books.filter((book) => !book.available)

  function handleLoan(bookId) {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId
          ? { ...book, available: false }
          : book
      )
    )
  }

  function handleReturn(bookId) {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId
          ? { ...book, available: true }
          : book
      )
    )
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-950' : 'bg-slate-100'}`}>
      <Header
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
      />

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

        <LoanPanel
          loans={borrowedBooks}
          onReturn={handleReturn}
        />
        <ReservationForm />
      </main>
    </div>
  )
}

export default App
