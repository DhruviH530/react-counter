import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count , setCount] = useState(0);

  const increament = ()=> setCount(count+1);
   const decrement = ()=> setCount(count-1);


  return (
    <div>
      <h1>Simple counter App</h1>


      <div>
        <button onClick={increament}>+</button>
        <span>{count}</span>
        <button onClick={decrement}>-</button>
      </div>
    </div>
    
 
    
  )
}

export default App
