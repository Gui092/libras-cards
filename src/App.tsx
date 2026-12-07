import './App.css'
import { SinalGrid } from './components/SinalGrid'
import { sinais } from './data/sinais'
import type { Tecla } from './types/tecla'
import { useState } from 'react'
import { PalavraMontada } from './components/PalavraMontada'

const LIMITE_FRASE = 50

function podeAdicionar(atual: Tecla[], tecla: Tecla): boolean {
  if (atual.length >= LIMITE_FRASE) return false
  if (tecla === ' ') {
    if (atual.length === 0) return false
    if (atual[atual.length - 1] === ' ') return false
  }
  return true
}

function App() {
  const [palavra, setPalavra] = useState<Tecla[]>([])

  function adicionarTecla(tecla: Tecla) {
    setPalavra((atual) => {
      if (!podeAdicionar(atual, tecla)) return atual
      return [...atual, tecla]
    })
  }

  function adicionarEspaco() {
    adicionarTecla(' ')
  }

  function apagarUltimo() {
    setPalavra((atual) => atual.slice(0, -1))
  }

  function limparPalavra() {
    setPalavra([])
  }

  const espacoBloqueado = !podeAdicionar(palavra, ' ')

  return (
    <main>
      <h1>Libras Cards</h1>
      <PalavraMontada
        palavra={palavra}
        aoApagarUltimo={apagarUltimo}
        aoLimpar={limparPalavra}
        aoAdicionarEspaco={adicionarEspaco}
        espacoBloqueado={espacoBloqueado}
      />
      <SinalGrid sinais={sinais} aoClicar={adicionarTecla} />
    </main>
  )
}

export default App
