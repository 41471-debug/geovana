import { useState } from 'react'
import IA from './assets/ia.png'
import './App.css'

export default function App() {

  return (
    <>
      <main>
        <img src={IA} alt="" />

        <footer>
       <button>Botão 1</button>
<button id="btn-principal">Botão 2 (O Especial)</button>
<button>Botão 3</button>
          </footer>
      </main>
    </>
  )
}


