
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'

function LoanPanel({ loans, onReturn }) {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          Empréstimos
        </h2>

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          Empréstimos ({loans.length})
        </span>
      </div>

      {loans.length === 0 ? (
        <p className="text-slate-500 text-sm">
          Nenhum empréstimo realizado ainda.
        </p>
      ) : (
        <div className="space-y-3">
          {loans.map((book) => (
            <Card key={book.id}>
              <CardContent className="p-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">
                    {book.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {book.author}
                  </p>
                </div>

                <Button
                  variant="outline"
                  onClick={() => onReturn(book.id)}
                >
                  Devolver
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default LoanPanel
