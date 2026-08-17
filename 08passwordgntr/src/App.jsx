import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  


  const [password, setPassword] = useState(""); //hook  pswd is variable and setpswd is function
  const [length, setLength] = useState(16);    //hook
  const [includeNumbers, setIncludeNumbers] = useState(true);   // hook
  const [includeCharacters, setIncludeCharacters] = useState(false); //hook

  function generatePassword() {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (includeNumbers) chars += "0123456789";
    if (includeCharacters) chars += "!@#$%^&*";

    let pass = "";

    for (let i = 0; i < length; i++) {
      let randomIndex = Math.floor(Math.random() * chars.length);
      pass += chars[randomIndex];
    }

    setPassword(pass);
  }

  useEffect(() => {
    generatePassword();
  }, [length, includeNumbers, includeCharacters]);

  function copyPassword() {
    navigator.clipboard.writeText(password);
  }

  return (
    <div>
      <input value={password} readOnly />
      <button onClick={copyPassword}>Copy</button>

      <br /><br />

      <input 
        type="range" 
        min="6" 
        max="20"
        value={length}
        onChange={(e) => setLength(e.target.value)}
      />
      <p>Length: {length}</p>

      <label>
        <input 
          type="checkbox"
          checked={includeNumbers}
          onChange={() => setIncludeNumbers(!includeNumbers)}
        />
        Numbers
      </label>

      <label>
        <input 
          type="checkbox"
          checked={includeCharacters}
          onChange={() => setIncludeCharacters(!includeCharacters)}
        />
        Characters
      </label>
    </div>
  );
}


 

export default App
