import { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { eventBus } from '../lib/eventBus'

function ReservationForm() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!email.includes('@') || !email.includes('.')) {
      setMessage('Digite um e-mail válido.')
      return
    }

    setMessage('Reserva realizada com sucesso!')

    eventBus.emit('activity', {
      id: Date.now(),
      message: `Reserva solicitada pelo e-mail ${email}.`,
    })

    setEmail('')
  }

  return (
    <section className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
        Reservar um livro
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <Button type="submit" className="w-full">
          Fazer reserva
        </Button>
      </form>

      {message && (
        <p className="text-sm mt-3 text-slate-600 dark:text-slate-300">
          {message}
        </p>
      )}
    </section>
  )
}

export default ReservationForm