import type { Tecla } from '../types/tecla'

export const LIMITE_FRASE = 50

export function podeAdicionar(atual: Tecla[], tecla: Tecla): boolean {
  if (atual.length >= LIMITE_FRASE) return false
  if (tecla === ' ') {
    if (atual.length === 0) return false
    if (atual[atual.length - 1] === ' ') return false
  }
  return true
}
