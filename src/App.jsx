import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
 
  return (
    <>
     <div>start learning about react</div>
     <Fruit/>
     <Hello/>
    </>
  )
}

export default App


function Hello(){
  return (
    <h1>hello from sahil</h1>
  )
}

function Fruit(){
  return(
    <h1>apple</h1>
  )
}
