import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setcolor] = useState("yellow")

  return (
    <div style={{backgroundColor: color , height: "100vh"}}>

     <button onClick={() => setcolor("red")}>Red</button> 
     <button onClick={() => setcolor("green") }>green</button>
     <button onClick={() => setcolor("blue") }>blue</button>

    </div>
  )
}

export default App
