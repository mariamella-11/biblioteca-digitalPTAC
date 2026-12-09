
import { useState } from 'react'
import { Button } from './ui/button'

function AvailabilityCheck() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  function checkAvailability() {
    setLoading(true)
    setResult('')

    console.log('1. Verificando disponibilidade...')

    const promise = new Promise((resolve) => {
      setTimeout(() => {
        resolve('Consulta concluída! Existem livros disponíveis no catálogo.')
      }, 2000)
    })

    promise.then((message) => {
      console.log('2. Promise resolvida.')

      setResult(message)
      setLoading(false)
    })

    setTimeout(() => {
      console.log('3. setTimeout executado.')
    }, 0)
  }

  return (
    <section className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
        Consulta de disponibilidade
      </h2>

      <p className="text-sm text-slate-500 dark:text-slate-300 mb-4">
        Consulte se existem livros disponíveis no catálogo.
      </p>

      <Button onClick={checkAvailability} disabled={loading}>
        {loading ? 'Consultando...' : 'Consultar disponibilidade'}
      </Button>

      {result && (
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-4">
          {result}
        </p>
      )}
    </section>
  )
}

export default AvailabilityCheck
