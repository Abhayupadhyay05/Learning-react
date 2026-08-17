import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let counter = 15

  const addValue = () => {
    console.log("value added", Math.random());
    counter = counter + 1
  }

  return (
    <>
    <h1>Hey Abhay</h1>
    <h2>counter value: {counter}</h2>

    <button
    onClick={addValue}
    >Add value</button>
    <br></br>
    <button>decrease value</button>
    </>
  )
}

export default App


// So here in this code we need hooks so why do we need hooks ?
/* The need for hooks (specifically useState in this case) becomes clear when you run this code and notice that the counter value on the screen never changes when you click the button, even though the variable counter is being updated in memory.

The Problem Your Code Demonstrates
When you click "Add value":

addValue() runs and increments counter from 15 to 16

But React does not re-render the component

The displayed value stays at 15 forever

Why Hooks Are Needed
React components are just functions. When they finish running, their local variables disappear. To make React "remember" data between renders and trigger re-renders when data changes, you need state.

The Corrected Code with useState
jsx
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  // Instead of: let counter = 15
  const [counter, setCounter] = useState(15)

  const addValue = () => {
    console.log("value added", Math.random());
    setCounter(counter + 1)  // This triggers a re-render
  }

  return (
    <>
    <h1>Hey Abhay</h1>
    <h2>counter value: {counter}</h2>

    <button onClick={addValue}>
      Add value
    </button>
    <br></br>
    <button>decrease value</button>
    </>
  )
}

export default App
Key Differences with useState
Without Hook	With useState
Variable resets on re-render	State persists between renders
No re-render when changed	Triggers re-render when changed
Can't track dynamic UI data	Perfect for dynamic UI data
What useState Does
Preserves data - React stores the value internally

Triggers re-renders - When setCounter is called, React re-runs the component

Returns current value - Always gives you the latest value

Visual Example
text
Without Hook:
Click → counter = 16 (in memory) → UI still shows 15 ❌

With useState:
Click → setCounter(16) → React re-renders → UI shows 16 ✅
This is why hooks are essential - they bridge the gap between React's render cycle and your dynamic data that needs to be displayed and updated.
*/