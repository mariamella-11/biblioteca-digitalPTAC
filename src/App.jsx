
import { useState } from 'react'

import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import AvailabilityCheck from './components/AvailabilityCheck'
import Footer from './components/Footer'

import { books as initialBooks, genres } from './data/books'
import { eventBus } from './lib/eventBus'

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
    const book = books.find((item) => item.id === bookId)

    setBooks((currentBooks) =>
      currentBooks.map((item) =>
        item.id === bookId
          ? { ...item, available: false }
          : item
      )
    )

    eventBus.emit('activity', {
      id: Date.now(),
      message: `Livro "${book.title}" foi emprestado.`,
    })
  }

  function handleReturn(bookId) {
    const book = books.find((item) => item.id === bookId)

    setBooks((currentBooks) =>
      currentBooks.map((item) =>
        item.id === bookId
          ? { ...item, available: true }
          : item
      )
    )

    eventBus.emit('activity', {
      id: Date.now(),
      message: `Livro "${book.title}" foi devolvido.`,
    })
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

        <ActivityPanel />

        <AvailabilityCheck />
      </main>
      <Footer />
    </div>
  )
}

export default App
