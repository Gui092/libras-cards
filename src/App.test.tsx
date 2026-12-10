import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  // Teste 1
  it('mostra o título', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Libras Cards' }),
    ).toBeInTheDocument()
  })

  // Teste 2
  it('a frase começa vazia', () => {
    render(<App />)

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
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

  // Teste 5
  it('Apagar último remove a última letra', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Letra A' }))
    await user.click(screen.getByRole('button', { name: 'Letra B' }))
    await user.click(screen.getByRole('button', { name: 'Apagar último' }))

    expect(screen.getByRole('status')).toHaveTextContent(/^A$/)
  })

  // Teste 6
  it('Limpar tudo esvazia a frase', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Letra A' }))
    await user.click(screen.getByRole('button', { name: 'Letra B' }))
    await user.click(screen.getByRole('button', { name: 'Limpar tudo' }))

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  // Teste 7
  it('os botões de apagar começam desabilitados', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: 'Apagar último' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Limpar tudo' })).toBeDisabled()
  })

  // Teste 8
  it('o botão Espaço começa desabilitado', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: 'Espaço' })).toBeDisabled()
  })

  // Teste 9
  it('o botão Espaço fica habilitado depois de uma letra', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Letra A' }))

    expect(screen.getByRole('button', { name: 'Espaço' })).toBeEnabled()
  })

  // Teste 10
  it('o botão Espaço fica desabilitado depois de um espaço', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Letra A' }))
    await user.click(screen.getByRole('button', { name: 'Espaço' }))

    expect(screen.getByRole('button', { name: 'Espaço' })).toBeDisabled()
  })

  // Teste 11
  it('forma uma frase com espaço entre as palavras', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Letra A' }))
    await user.click(screen.getByRole('button', { name: 'Espaço' }))
    await user.click(screen.getByRole('button', { name: 'Letra B' }))

    expect(screen.getByRole('status')).toHaveTextContent(/^A B$/)
  })
})
