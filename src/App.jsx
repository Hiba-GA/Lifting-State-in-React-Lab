import { useState } from 'react'
import CounterDisplay from './CounterDisplay'
import CounterControls from './CounterControls'

function App() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

function decrement() { 
  if (count > 0) { 
    setCount(count - 1) 
  } 
}

  return (
    <div>
      <h1>Latabat</h1>
      <h2>Exercise 1: Lifted Counter State</h2>
      <CounterDisplay count={count} />
      <CounterControls increment={increment} decrement={decrement} />
    </div>
  )
}

export default App
