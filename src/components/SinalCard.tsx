import type { Caractere, Sinal } from '../types/sinal'

type SinalCardProps = {
  sinal: Sinal
  aoClicar: (id: Caractere) => void
}

export function SinalCard({ sinal, aoClicar }: SinalCardProps) {
  return (
    <button
      type="button"
      onClick={() => aoClicar(sinal.id)}
      className="card"
      aria-label={sinal.descricao}
    >
      {sinal.imagem ? (
        <img src={sinal.imagem} alt="" width={120} height={120} />
      ) : null}
      <span className="card-letra">{sinal.id}</span>
    </button>
  )
}
