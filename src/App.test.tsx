import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import App from './App'

// Teste 1
describe('App', () => {
  it('mostra o título', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Libras Cards' }),
    ).toBeInTheDocument()
  })
})

// Teste 2
it('a frase começa vazia', () => {
  render(<App />)

  expect(screen.getByRole('status', { name: '' })).toBeEmptyDOMElement()
})

// Teste 3
it('clicar na letra A mostra A na frase', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'Letra A' }))

  expect(screen.getByRole('status')).toHaveTextContent(/^A$/)
})

// Teste 4
it('clicar nas letras A e B mostra AB na frase', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'Letra A' }))
  await user.click(screen.getByRole('button', { name: 'Letra B' }))

  expect(screen.getByRole('status')).toHaveTextContent(/^AB$/)
})
