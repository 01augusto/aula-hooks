import { useState } from 'react';
import './App.css'

function App() {

  var nome = "Augusto";
 

  const [name, setName] = useState("Valor inicial")

  const [sobrenome, setSobrenome] = useState("Valor inicial")

function mudarNome(event){
    nome =(event.target.value);
    setName(event.target.value);
  }

  function mudarSobrenome(event){
    setSobrenome(event.target.value);
  }



  return (
    <>
      <p>Informe seu nome</p>
      <input onChange={mudarNome}/>
      <p>{nome}</p>
      <p>Agora via useState : {name}</p>

      <p>Informe seu sobrenome</p>
      <input onChange={mudarSobrenome}/>
      <p>Agora via useState : {sobrenome}</p>

    </>
  )
}

export default App
