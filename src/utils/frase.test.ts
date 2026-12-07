import { describe, expect, it } from 'vitest'
import { LIMITE_FRASE, podeAdicionar } from './frase'

describe('podeAdicionarLetra', () => {
  it('aceita uma letra numa lista vazia', () => {
    expect(podeAdicionar([], 'A')).toBe(true)
  })

  it('recusa o espaço quando a lista está vazia', () => {
    expect(podeAdicionar([], ' ')).toBe(false)
  })

  it('aceita o espaço depois de uma letra', () => {
    expect(podeAdicionar(['A'], ' ')).toBe(true)
  })

  it('recusa o segundo espaço seguido', () => {
    expect(podeAdicionar(['A', ' '], ' ')).toBe(false)
  })

  it('aceita uma letra depois de um espaço', () => {
    expect(podeAdicionar(['A', ' '], 'A')).toBe(true)
  })

  it('recusa qualquer tecla quando o limite foi atingido', () => {
    const cheia = Array(LIMITE_FRASE).fill('A')
    expect(podeAdicionar(cheia, 'B')).toBe(false)
  })

  it('aceita uma tecla quando falta uma posição para o limite', () => {
    const quaseCheia = Array(LIMITE_FRASE - 1).fill('A')
    expect(podeAdicionar(quaseCheia, 'B')).toBe(true)
  })
})
