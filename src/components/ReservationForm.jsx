import { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'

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
    setEmail('')
  }

  return (
    <section className="bg-white rounded-xl p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 mb-4">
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
        <p className="text-sm mt-3 text-slate-600">
          {message}
        </p>
      )}
    </section>
  )
}

export default ReservationForm