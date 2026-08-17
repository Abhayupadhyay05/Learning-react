import React from 'react'
const [form, setForm] = useState({})

const App = () => {
  const handleClick = () => {
    alert("hello i am clicked")
  }

  const handleChange = (e) => {
    setForm({...form, [e.target.name]:e.target.value})
  }
  return (
    <>
    <div>
      <button onClick={handleClick}>click me</button>
    </div>
    <input type="text" name = 'email' value={FormData.email?FormData.email:""} onChange={handleChange}></input>
    </>
  )
}

export default App