import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    
  const [count, setCount] = useState(0)
   
     const addvalue = () => {
  setCount(prev => prev + 1);

}


     const removevalue = () => {
     if (count === 0) {
      alert("Negative values are not allowed!");
  } else {
    setCount(prev => prev - 1);
  }
}


  return (
    <>
      <h1>Chai or code </h1>
      <h2>counter value:{ count} </h2>
      <button onClick={addvalue}> Incresebutton </button>
      <br />
      <br />
      <button onClick={removevalue}> Decresebutton </button>
    </>
  )
}

export default App
