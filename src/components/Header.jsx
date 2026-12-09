
import { Button } from './ui/button'

function Header({ darkMode, onToggleTheme }) {
  return (
    <header className="bg-slate-900 text-white px-6 py-5 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Biblioteca Digital
          </h1>

          <p className="text-slate-300 text-sm mt-1">
            Seu próximo livro favorito está aqui.
          </p>
        </div>

        <Button
          variant="outline"
          className="text-slate-900 dark:text-white border-slate-900 dark:border-white bg-white dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-700"
          onClick={onToggleTheme}
        >
          {darkMode ? 'Modo claro ☀️' : 'Modo escuro 🌙'}
        </Button>
      </div>
    </header>
  )
}

export default Header
