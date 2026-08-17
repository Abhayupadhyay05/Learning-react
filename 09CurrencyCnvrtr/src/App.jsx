import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 
  const[amount , setAmount] = useState(0);
  const[result , setResult] = useState(0);
  
  const convertCurrency = () => {
     const rate = 50;
     setResult(amount*rate);
  };

 return(
  <div>
   <h1>Currency converter</h1>
   <input
   type = "number"
   value = {amount}
   onChange={(e) => setAmount(e.target.value)}
    />
    <button onClick={convertCurrency}>Convert</button>
    <h2>Result : {result}</h2>

  </div>

 );
}
export default App;