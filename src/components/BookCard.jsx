
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'

function BookCard({ book, onLoan }) {
  return (
    <Card className="overflow-hidden bg-white dark:bg-slate-900 dark:border-slate-700 hover:shadow-lg transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            {book.genre}
          </span>

          <span
            className={`text-xs font-semibold ${
              book.available ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {book.available ? 'Disponível' : 'Indisponível'}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-4">
          {book.title}
        </h3>

        <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
          {book.author}
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-300 mt-3">
          {book.pages} páginas
        </p>

        <Button
          className="w-full mt-5"
          disabled={!book.available}
          onClick={() => onLoan(book.id)}
        >
          {book.available ? 'Pegar emprestado' : 'Indisponível'}
        </Button>
      </CardContent>
    </Card>
  )
}

export default BookCard
