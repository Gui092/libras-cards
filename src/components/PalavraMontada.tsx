import type { Tecla } from '../types/tecla'

type PalavraMontadaProps = {
  palavra: Tecla[]
  aoApagarUltimo: () => void
  aoLimpar: () => void
  aoAdicionarEspaco: () => void
  espacoBloqueado: boolean
}

export function PalavraMontada({
  palavra,
  aoApagarUltimo,
  aoLimpar,
  aoAdicionarEspaco,
  espacoBloqueado,
}: PalavraMontadaProps) {
  const vazio = palavra.length === 0

  return (
    <section aria-label="Palavra formada">
      <p role="status" aria-live="polite" className="palavra">
        {palavra.join('')}
      </p>
      <button
        type="button"
        onClick={aoApagarUltimo}
        disabled={vazio}
        className="botao"
      >
        Apagar último
      </button>
      <button
        type="button"
        onClick={aoLimpar}
        disabled={vazio}
        className="botao"
      >
        Limpar tudo
      </button>
      <button
        type="button"
        onClick={aoAdicionarEspaco}
        disabled={espacoBloqueado}
        className="botao"
      >
        Espaço
      </button>
    </section>
  )
}
